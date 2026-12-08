function int32ToIp(int32){
    const int32Bin = int32.toString(2).padStart(32, 0);
    const ipv4Bin = [];
    let start = 0;
    let end = 8;
    let ipV4 = [];
    
    for (let x = 0; x < 4; x++) {
        ipv4Bin.push(int32Bin.slice(start, end));
        start += 8;
        end += 8;
    }

    for (let x = 0; x < ipv4Bin.length; x++) {
        let idx = parseInt(ipv4Bin[x], 2).toString();
        ipV4.push(idx);
    }



    return ipV4.join('.');
}

console.log(int32ToIp(2149583361));