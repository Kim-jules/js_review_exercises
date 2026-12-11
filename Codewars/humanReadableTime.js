function humanReadable (seconds) {
  let remainingSeconds = seconds;
  let hh = Math.floor(remainingSeconds/3600);
  remainingSeconds -= (hh * 3600);
  let mm = Math.floor(remainingSeconds/60);
  remainingSeconds -= (mm * 60);
  let ss = remainingSeconds;
  
    let hours = hh < 10 ? String(hh).padStart(2, '0') : hh;
    let minutes = mm < 10 ? String(mm).padStart(2, '0') : mm;
    let sec = ss < 10 ? String(ss).padStart(2, '0') : ss;

    return `${hours}:${minutes}:${sec}`;
    
}