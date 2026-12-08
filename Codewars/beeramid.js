// Returns number of complete beeramid levels
function beeramid(bonus, price) {
  let levels = 0;
  let beers = Math.floor(bonus/price);
  let count = 1;
  
  while (beers > 0) {
    let result = count ** 2;
    
    if (result <= beers) {
      beers -= result;
      levels++;
      count++;
    } else {
      break;
    }
  }
  
  return levels;
}

console.log(beeramid(9, 2), 1);
console.log(beeramid(10, 2), 2);
console.log(beeramid(11, 2), 2);
console.log(beeramid(21, 1.5), 3);
console.log(beeramid(454, 5), 5);
console.log(beeramid(455, 5), 6);
console.log(beeramid(4, 4), 1);
console.log(beeramid(3, 4), 0);
console.log(beeramid(0, 4), 0);
console.log(beeramid(-1, 4), 0);