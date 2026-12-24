const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const u = "https://agasobanuyenow.com/watch/tv/prisoner-by-sikov/1/";
const desc = "Follows a young prison officer transporting a high-value prisoner to testify against his crime syndicate, with their relationship evolving throughout the dangerous journey.";
let c = 0;
s = s.replace(/\{[^{}]*title: *"PRISONER S1EP(\d)[^"]*"[^{}]*\}/g, (b, n) => {
  if (!/seekplayer/.test(b)) return b;
  c++;
  return b.replace(/description: *"[^"]*"/, `description: "${desc}"`)
          .replace(/interpreter: *"[^"]*"/, 'interpreter: "SIKOV"')
          .replace(/watchLink: *"[^"]*"/, `watchLink: "${u}${n}"`)
          .replace(/downloadLink: *"[^"]*"/, `downloadLink: "${u}${n}"`);
});
fs.writeFileSync('movies.js', s);
console.log('replaced', c);
