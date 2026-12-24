const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const desc = "In 1878, 292 samurais gather for a battle royale lured by a 100 thousand yen prize. Wooden tags are given, last survivor reaching Tokyo wins. Shujiro Saga participates to save his sick family. A dangerous game of survival unfolds on journey.";
let c = 0;
s = s.replace(/\{[^{}]*title: *"THE LAST SU?A?MURAI STANDING[^"]*"[^{}]*\}/g, b => { c++; return b.replace('THE LAST SUMURAI', 'THE LAST SAMURAI').replace(/description: *"[^"]*"/, `description: "${desc}"`); });
fs.writeFileSync('movies.js', s);
console.log('fixed', c);
