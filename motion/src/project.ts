import {makeProject} from '@motion-canvas/core';
import rr from './scenes/rr?scene';
import race from './scenes/race?scene';
import semaphore from './scenes/semaphore?scene';
import turn from './scenes/turn?scene';
import peterson from './scenes/peterson?scene';
import bakery from './scenes/bakery?scene';
import condVar from './scenes/condVar?scene';
import testAndSet from './scenes/testAndSet?scene';
import swapLock from './scenes/swapLock?scene';
import spinlock from './scenes/spinlock?scene';
import semOrder from './scenes/semOrder?scene';
import readersWriters from './scenes/readersWriters?scene';
import dining from './scenes/dining?scene';
import ragAvoid from './scenes/ragAvoid?scene';
import safeState from './scenes/safeState?scene';
import banker from './scenes/banker?scene';
import fcfs from './scenes/fcfs?scene';
import sstf from './scenes/sstf?scene';
import scan from './scenes/scan?scene';
import cscan from './scenes/cscan?scene';
import clook from './scenes/clook?scene';

export default makeProject({
  scenes: [
    rr,
    race, turn, peterson, bakery, condVar, testAndSet, swapLock, spinlock, semaphore, semOrder, readersWriters, dining,
    ragAvoid, safeState, banker,
    fcfs, sstf, scan, cscan, clook,
  ],
});
