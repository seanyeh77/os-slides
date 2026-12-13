import {diskScene} from './disk';
export default diskScene('C-SCAN', [
  ...[65, 67, 98, 122, 124, 183, 199].map(to => ({to})),
  {to: 0, jump: true},
  ...[14, 37].map(to => ({to})),
]);
