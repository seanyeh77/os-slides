import {makeProject} from '@motion-canvas/core';
import rr from './scenes/rr?scene';
import race from './scenes/race?scene';
import semaphore from './scenes/semaphore?scene';
import ragAvoid from './scenes/ragAvoid?scene';
import safeState from './scenes/safeState?scene';
import banker from './scenes/banker?scene';
import fcfs from './scenes/fcfs?scene';
import sstf from './scenes/sstf?scene';
import scan from './scenes/scan?scene';
import cscan from './scenes/cscan?scene';
import clook from './scenes/clook?scene';

export default makeProject({
  scenes: [rr, race, semaphore, ragAvoid, safeState, banker, fcfs, sstf, scan, cscan, clook],
});
