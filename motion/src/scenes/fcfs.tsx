import {diskScene, QUEUE} from './disk';
export default diskScene('FCFS', QUEUE.map(to => ({to})));
