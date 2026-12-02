const numbers = {
    0: 'zero',
    1: 'one',
    2: 'two',
    3: 'three',
    4: 'four',
    5: 'five',
    6: 'six',
    7: 'seven',
    8: 'eight',
    9: 'nine',
    10: 'ten',
    11: 'eleven',
    12: 'twelve',
    13: 'thirteen',
    14: 'fourteen',
    15: 'fifteen',
    16: 'sixteen',
    17: 'seventeen',
    18: 'eighteen',
    19: 'nineteen',
    20: 'twenty',
    30: 'thirty',
    40: 'forty',
    50: 'fifty',
    60: 'sixty',
    70: 'seventy',
    80: 'eighty',
    90: 'ninety',
    100: 'hundred',
    1000: 'thousand',
    1000000: 'million',
    1000000000: 'billion',
    1000000000000: 'trillion'
}

let n = 230032344;
let nLength = n.toString().length;

function changeToWord(number) {
    let nLength = number.toString().length;
    if (nLength <= 2) {
        const tens = Math.floor(number / 10) * 10;
        const ones = number % 10;
        const tensWord = numbers[tens] || '';
        const onesWord = numbers[ones] || '';
        return tensWord + " " + onesWord;
    }
}

console.log(changeToWord(23))