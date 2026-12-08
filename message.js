var num = 99;

while (num >= 0) {
    console.log(`${num} bottle` + (num === 1 ? "" : "s") 
                + ` of juice on the wall!` 
                + ` ${num} bottle` 
            + (num === 1 ? "" : "s")
            + ` of juice! Take one down, pass it around...`
        + ((num === 0 || num === 1) ? "" : ` ${num - 1} bottle` + ((num - 1) === 1 ? "" : "s") 
                + ` of juice on the wall!`));
    num--;
}

var num = 99;

while (num > 0) {
    console.log(
        `${num} bottle` + (num === 1 ? "" : "s") +
        ` of juice on the wall!` +
        ` ${num} bottle` + (num === 1 ? "" : "s") +
        ` of juice! Take one down, pass it around...` +
        ` ${num - 1} bottle` + ((num - 1) === 1 ? "" : "s") +
        ` of juice on the wall!`
    );

    num--;
}