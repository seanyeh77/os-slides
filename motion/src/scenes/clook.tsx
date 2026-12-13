import {diskScene} from './disk';
export default diskScene('C-LOOK', [
  ...[65, 67, 98, 122, 124, 183].map(to => ({to})),
  {to: 14, jump: true},
  {to: 37},
]);
