const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const u = "https://agasobanuyenow.com/watch/tv/last-samurai-standing-by-sankara/1/";
let c = 0;
s = s.replace(/\{[^{}]*title: *"THE LAST SAMURAI STANDING EP ?(\d)[^"]*"[^{}]*\}/g, (b, n) => {
  c++;
  return b.replace(/watchLink: *"[^"]*"/, `watchLink: "${u}${n}"`)
          .replace(/downloadLink: *"[^"]*"/, `downloadLink: "${u}${n}"`);
});
fs.writeFileSync('movies.js', s);
console.log('replaced', c);
