import { Decimal } from '../Decimal.ts';

const p = performance.now();

let val = Decimal.fromString('0');
let step = Decimal.fromString('0.1');


for (let i = 0; i < 1_000_000; i++) {
  if (i !== 1000) {
    val = val.add(step);
  } else {
    val = val.minus(step);
  }
}

console.log(val.toString(), performance.now() - p);