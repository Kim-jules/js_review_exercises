let word = "stressed";
let arr_word = word.split("");
let reversed_word = [];

for (let x = word.length - 1; x >= 0; x--) { 
    reversed_word.push(arr_word[x]);
}

console.log('====================================');
console.log(reversed_word.join(''));
console.log('====================================');