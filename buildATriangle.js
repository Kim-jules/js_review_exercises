// creates a line of * for a given length
function makeLine(length) {
    let line = "";
    for (var j = 1; j <= length; j++) {
        line += "* ";
    }

    let line_len = line.length;

    if (line_len >= 3 || line_len < 10) {
        line.replace(/\s+/g, "");
    }
    

    return line + "\n";
}

// your code goes here.  Make sure you call makeLine() in your own code.
function buildTriangle(num) {
    let triangle = "";

    for (let n = 0; n <= num; n++) {
        triangle += makeLine(n);
    }

    
    return triangle;
}


// test your code by uncommenting the following line
console.log(buildTriangle(10));