const p = performance.now();

let val = 0;
let step = 0.1;

for (let i = 0; i < 1_000_000; i++) {
  if (i !== 1000) {
    val = val + step
  } else {
    val = val - step
  }

}

console.log(val.toString(), performance.now() - p);