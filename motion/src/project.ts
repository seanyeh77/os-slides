import {makeProject} from '@motion-canvas/core';
import fcfs from './scenes/fcfs?scene';
import sstf from './scenes/sstf?scene';
import scan from './scenes/scan?scene';
import cscan from './scenes/cscan?scene';
import clook from './scenes/clook?scene';

export default makeProject({
  scenes: [fcfs, sstf, scan, cscan, clook],
});
