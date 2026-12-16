// Which thread receives a signal? One process: main, T1, T2 and a signal thread S.
#define _GNU_SOURCE
#include <pthread.h>
#include <setjmp.h>
#include <signal.h>
#include <stdio.h>
#include <string.h>
#include <unistd.h>
#include <sys/syscall.h>

static __thread const char *me = "main";
static __thread sigjmp_buf back;
static pid_t tid(void) { return (pid_t)syscall(SYS_gettid); }

static void say(const char *what, int s) {
  char buf[96];
  int n = snprintf(buf, sizeof buf, "   %s %s in %s (tid %d)\n", strsignal(s), what, me, tid());
  if (write(1, buf, n) < 0) _exit(1);
}
static void on_sig(int s) { say("handled", s); }
static void on_segv(int s) { say("handled", s); siglongjmp(back, 1); }

static pthread_barrier_t ready, go1;
static void *worker(void *arg) {
  me = arg;
  sigset_t s; sigemptyset(&s); sigaddset(&s, SIGUSR2);
  if (strcmp(me, "T1") == 0) sigaddset(&s, SIGINT);   // T1 blocks SIGINT
  pthread_sigmask(SIG_BLOCK, &s, NULL);
  printf("%s tid %d\n", me, tid()); fflush(stdout);
  pthread_barrier_wait(&ready);
  if (strcmp(me, "T2") == 0) {
    pthread_barrier_wait(&go1);
    if (!sigsetjmp(back, 1)) *(volatile int *)0 = 1;  // T2 writes to address 0
    pthread_barrier_wait(&go1);
  }
  for (;;) pause();
}
static void *sigthread(void *arg) {
  me = arg;
  sigset_t s; sigemptyset(&s); sigaddset(&s, SIGUSR2);
  printf("%s tid %d\n", me, tid()); fflush(stdout);
  pthread_barrier_wait(&ready);
  for (;;) { int sig; sigwait(&s, &sig); say("taken by sigwait", sig); }
}

int main(void) {
  struct sigaction sa = { .sa_handler = on_sig }, sv = { .sa_handler = on_segv };
  sigaction(SIGINT, &sa, NULL);
  sigaction(SIGSEGV, &sv, NULL);
  sigset_t s; sigemptyset(&s); sigaddset(&s, SIGUSR2);
  pthread_sigmask(SIG_BLOCK, &s, NULL);                 // every thread inherits: SIGUSR2 blocked
  printf("pid %d, main tid %d\n", getpid(), tid()); fflush(stdout);
  pthread_barrier_init(&ready, NULL, 4); pthread_barrier_init(&go1, NULL, 2);
  pthread_t t1, t2, t3;
  pthread_create(&t1, NULL, worker, "T1");
  pthread_create(&t2, NULL, worker, "T2");
  pthread_create(&t3, NULL, sigthread, "S");
  pthread_barrier_wait(&ready);
  sigaddset(&s, SIGINT); pthread_sigmask(SIG_BLOCK, &s, NULL);  // main blocks SIGINT too

  printf("1. T2 writes to address 0\n"); fflush(stdout);
  pthread_barrier_wait(&go1); pthread_barrier_wait(&go1); usleep(100000);
  printf("2. kill(pid, SIGINT), main and T1 block SIGINT\n"); fflush(stdout);
  kill(getpid(), SIGINT); usleep(200000);
  printf("3. kill(pid, SIGUSR2), only S waits for it\n"); fflush(stdout);
  kill(getpid(), SIGUSR2); usleep(200000);
  printf("4. kill(pid, SIGTERM), no handler\n"); fflush(stdout);
  kill(getpid(), SIGTERM); usleep(200000);
  printf("not reached\n");
  return 0;
}
