import Decimal from 'decimal.js-light';

const p = performance.now();

let val = new Decimal('0');
let step = new Decimal('0.1');


for (let i = 0; i < 1_000_000; i++) {
  if (i !== 1000) {
    val = val.add(step);
  } else {
    val = val.pow(step);
  }

}

console.log(val.toString(), performance.now() - p);