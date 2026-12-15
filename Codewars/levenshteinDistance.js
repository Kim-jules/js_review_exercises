function levenshtein(a,b)
{
  let levenshtein_distance = 0;
  let first_str_len = a.length;
  let second_str_len = b.length;
  
  for (let i = 0; i < first_str_len; i++) {
      if (b.includes(a[i]) === false) {
          levenshtein_distance++;
      }
  }
    
    if (second_str_len !== 0 && (first_str_len < second_str_len || first_str_len > second_str_len)) {
        levenshtein_distance += Math.abs(second_str_len - first_str_len);
    }
  
  return levenshtein_distance;
}

console.log('====================================');
console.log(levenshtein("flaw", "lawn"));
console.log('====================================');