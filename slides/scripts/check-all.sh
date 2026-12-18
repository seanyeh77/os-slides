#!/usr/bin/env bash
# Compare the decks with their ledgers (FACTS-<deck>.json), then build decks and run the teaching-materials-style checker on each.
# Usage: scripts/check-all.sh               the decks changed against $BASE; after a change in a shared file also the sample,
#                                           18 slides in which every mechanism occurs (scripts/pick.mjs)
#        scripts/check-all.sh deck ...      these decks (deck = file name without .md)
#        scripts/check-all.sh --all         every deck; CI runs this
# Env:   CHECKER_REF, CHECKER_SHA256, FACTS_SHA256  agent-skills commit and file hashes of check_slides.py and check_facts.py
#                 (pinned below; CI uses the same)
#        CHECKER, FACTS_CHECKER  path to a local check_slides.py or check_facts.py instead (only to try a change before pushing it)
#        BASE     what changes are compared with (default: origin/main)
#        CHROME   Chrome/Chromium binary (optional)   OUT  output folder (default: ~/.cache/slides-check, private to you)
#        SHOTS    set to 1 to save a screenshot of every slide and click in $OUT/shots-<deck>/
#        JOBS     decks checked at the same time (default: 4; each takes about 600 MB of memory)
#        PORT     first port of the preview servers (default: 4290; one port per job)
#        PY       Python with Playwright (default: uv run --no-project --with playwright python)
# Exit 1 if any deck has problems. The comparison needs no browser, takes under a second and covers every deck unless decks
# are named; when it fails, nothing is built.
# Each deck needs ../OUTLINE-<deck>.md, its per-slide animation analysis; the checker compares it with the build.
# The decks with MotionCanvas embed public/motion/ (gitignored): scripts/check-motion.sh builds and checks it; run it first.
set -u
cd "$(dirname "$0")/.."
OUT=${OUT:-${XDG_CACHE_HOME:-$HOME/.cache}/slides-check}
mkdir -p "$OUT" && chmod 700 "$OUT"
[ -O "$OUT" ] || { echo "$OUT is not owned by you; refusing to use it"; exit 2; }
# The checker is code this script runs: pinned to a commit and to its sha256, downloaded again on any mismatch.
CHECKER_REF=${CHECKER_REF:-70c47c56ab56316dbff0d1035a0144c41f9061d6}   # teaching-materials-style 1.27.0
CHECKER_SHA256=${CHECKER_SHA256:-013cd0201c6ecbef67286dfdf5397a4760387c44e9575a6d3d604ab7689f92b3}
FACTS_SHA256=${FACTS_SHA256:-7c453a6b795d02da41c836930916959bc8c1c07a1888f830d60d900f058a4eb5}
# pinned <file> <sha256>: download a script of the skill at the pinned commit, unless the right one is there; prints its path
pinned() {
  local path=$OUT/${1%.py}-$CHECKER_REF.py
  # Only the path may reach stdout: some versions of sha256sum name a missing file there, even with --status.
  if ! echo "$2  $path" | sha256sum -c --status >/dev/null 2>&1; then
    curl -fsSL "https://raw.githubusercontent.com/seanyeh77/agent-skills/$CHECKER_REF/plugins/teaching-materials-style/skills/slidev-decks/scripts/$1" -o "$path" || return 1
    echo "$2  $path" | sha256sum -c --status >/dev/null || { echo "$1 does not match the pinned sha256" >&2; rm -f "$path"; return 1; }
  fi
  echo "$path"
}
CHECKER=${CHECKER:-$(pinned check_slides.py "$CHECKER_SHA256")} || exit 2
FACTS_CHECKER=${FACTS_CHECKER:-$(pinned check_facts.py "$FACTS_SHA256")} || exit 2
every=($(node -e 'for (const d of require("./site/slides.json")) console.log(d.path.replace(/\/$/, ""))'))
BASE=${BASE:-origin/main}; decks=(); named=(); with_sample=
case ${1:-} in
  --all) [ $# -eq 1 ] || { echo "--all takes no deck names"; exit 2; }; decks=("${every[@]}") ;;
  -*) echo "unknown option $1 (usage: check-all.sh [--all | deck ...])"; exit 2 ;;
  '')
    changes=$(node scripts/pick.mjs changed "$BASE") || { echo "cannot compare with $BASE: name decks, set BASE, or use --all"; exit 2; }
    while read -r kind name; do
      case $kind in deck) decks+=("$name") ;; shared) with_sample+=" $name" ;; ignored) echo "not checked here: $name" ;; esac
    done <<<"$changes" ;;
  *) decks=("$@"); named=("$@") ;;
esac
python3 "$FACTS_CHECKER" . ${named[@]+"${named[@]}"} || { echo "The slides do not cover their ledgers (above): nothing was built."; exit 1; }
if [ $# -eq 0 ]; then
  echo "Changed against $BASE: ${decks[*]:-no deck}${with_sample:+; shared files:$with_sample}"
  [ -z "$with_sample" ] || echo "Shared files reach every deck. Only the sample is checked for them."
  left=(); for d in "${every[@]}"; do [[ " ${decks[*]} " == *" $d "* ]] || left+=("$d"); done
  [ ${#left[@]} -eq 0 ] || echo "Left out: ${left[*]}. Everything: scripts/check-all.sh --all"
  [ -n "$with_sample" ] || [ ${#decks[@]} -gt 0 ] || exit 0
fi
[ -d public/motion ] || echo "warning: public/motion/ is missing, so the MotionCanvas slides have no animation: run scripts/check-motion.sh first"
PORT=${PORT:-4290}; JOBS=${JOBS:-4}; bad=0; PY=${PY:-uv run --no-project --with playwright python}
[[ $JOBS =~ ^[1-9][0-9]*$ ]] || { echo "JOBS must be a number from 1"; exit 2; }
RUN=$(mktemp -d); SAMPLE=
# Stop the servers and checks this run started, also when it is interrupted.
trap 'trap - EXIT; kill $(jobs -p) 2>/dev/null; wait; rm -rf "$RUN" "$SAMPLE"; exit $bad' EXIT
trap 'bad=130; exit' INT TERM
# The sample is a deck only for this run. Slidev needs its file here, next to components/.
SAMPLE=check-sample-$$.md
entry() { [ "$1" = sample ] && echo "$SAMPLE" || echo "$1.md"; }
outline() { [ "$1" = sample ] && echo "$RUN/OUTLINE-sample.md" || echo "../OUTLINE-$1.md"; }
if [ -n "$with_sample" ]; then
  node scripts/pick.mjs sample "$SAMPLE" "$(outline sample)" || { bad=1; exit; }
  decks=(sample ${decks[@]+"${decks[@]}"})
fi

# check <deck> <port>: serve one built deck and check it; the exit code goes to $RUN/<deck>.
# Runs in a subshell. pid and child are not local: the EXIT trap still needs them after the function has ended.
check() {
  pid= child=
  trap 'kill $pid $child 2>/dev/null; wait' EXIT
  trap 'exit 130' INT TERM
  # NO_COLOR: with CI set, vite colors its output, and the line looked for below would not match.
  NO_COLOR=1 node node_modules/.bin/vite preview --bypass-lock --outDir "$OUT/$1" --port "$2" --strictPort >"$OUT/$1.serve" 2>&1 &
  pid=$!
  # Wait for this server's own line, not for an answer on the port: another server there would show a wrong deck.
  for _ in {1..150}; do
    grep -q "Local:.*localhost:.*$2" "$OUT/$1.serve" && break
    kill -0 $pid 2>/dev/null || break
    sleep 0.2
  done
  if ! kill -0 $pid 2>/dev/null || ! grep -q "Local:.*localhost:.*$2" "$OUT/$1.serve"; then
    echo "$1: the preview server did not start:"; tail -5 "$OUT/$1.serve"; exit 1
  fi
  $PY "$CHECKER" "http://localhost:$2/" --outline "$(outline "$1")" ${CHROME:+--chrome "$CHROME"} ${SHOTS:+--shots "$OUT/shots-$1"} >"$OUT/$1.txt" 2>&1 &
  child=$!
  wait $child; local code=$?
  echo "$1: $(tail -1 "$OUT/$1.txt") ($SECONDS s)"
  echo $code >"$RUN/$1"
}

# Builds take a few seconds each and share files, so they run one after another.
built=()
for d in "${decks[@]}"; do
  rm -f "$OUT/$d.txt"
  if npx slidev build "$(entry "$d")" --base ./ --out "$OUT/$d" >"$OUT/$d.build" 2>&1; then built+=("$d")
  else echo "$d: build failed (see $OUT/$d.build)"; bad=1; fi
done
# The decks with the most slides first, so that no long one is left running alone at the end.
mapfile -t built < <(for d in "${built[@]}"; do echo "$(grep -cE '^\| *[0-9]+ ' "$(outline "$d")") $d"; done | sort -rn | cut -d' ' -f2)
declare -A port_of
free=(); for ((i = 0; i < JOBS; i++)); do free+=($((PORT + i))); done
for d in "${built[@]}"; do
  if [ ${#free[@]} -eq 0 ]; then
    wait -n -p done_pid; free+=("${port_of[$done_pid]}")
  fi
  port=${free[0]}; free=("${free[@]:1}")
  (SECONDS=0; check "$d" "$port") & port_of[$!]=$port
done
wait
# A deck without a result counts as a failure.
for d in "${built[@]}"; do
  [ "$(cat "$RUN/$d" 2>/dev/null)" = 0 ] || { echo "$d: failed (see $OUT/$d.txt)"; bad=1; }
done
exit $bad
