function score( dice ) {
  // Fill me in!
  
  
    let ones = dice.filter(num => num === 1).length;
    let twos = dice.filter(num => num === 2).length;
    let threes = dice.filter(num => num === 3).length;
    let fours = dice.filter(num => num === 4).length;
    let fives = dice.filter(num => num === 5).length;
    let sixs = dice.filter(num => num === 6).length;
    let score = 0;

    let scoreDistribution = {
    1: 1000,
    2: 200,
    3: 300,
    4: 400,
    5: 500,
    6: 600,
    }

    if (ones === 3) {
        score += scoreDistribution[1];
    } else if (ones > 3) { 
        let calc = ones - 3;
        score += scoreDistribution[1] + ((scoreDistribution[1] / 10) * calc);
    }
    if (twos >= 3) {
        score += scoreDistribution[2];
    }
    if (threes >= 3) {
        score += scoreDistribution[3];
    }
    if (fours >= 3) {
        score += scoreDistribution[4];
    }
    if (fives === 3) {
        score += scoreDistribution[5];
    } else if (fives > 3) { 
        let calc = fives - 3;
        score += scoreDistribution[5] + ((scoreDistribution[5] / 10) * calc);
    }
    if (sixs >= 3) {
        score += scoreDistribution[6];
    }
    if (ones < 3 && ones !== 0){
        score += (scoreDistribution[1] / 10) * ones;
    }
    if (fives < 3 && fives !== 0) {
        score += (scoreDistribution[5] / 10) * fives;
    }

    return score;
}