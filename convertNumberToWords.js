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

}

let n = 230032344;

function changeToWord(number) {
    let word = "";
    let nums = (number.toString()).split("");
    let len_num = (number.toString()).length;
    
    for (let x = 0; x < len_num - 1; x++) {
        switch (len_num) {
            case 4:
                const thousands = Math.floor(number / 1000)
                word = numbers[thousands] + " " + numbers[1000] || "";
                nums.splice(0, 1);
                break;
            case 3:
                const hundred = Math.floor(((number.toString()).split("")).splice(1, len - 1) / 100);
                word = word + " " + numbers[hundred];
                nums.splice(0, 1);
            case 2:
                const tens = Math.floor(number / 10) * 10;
                const ones = number % 10;
                word = word + " " + (numbers[tens] + " " + numbers[ones]);
                break;
            default:
                word = word + " " + numbers[number];
                break;
        }
    }



    return word;
}

console.log(changeToWord(2322))