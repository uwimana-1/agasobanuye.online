const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const links = JSON.parse(process.argv[2]);
const desc = "In 1930 Korea, a Korean police detective is recruited by the Japanese to help them quash Korean rebels. A man donning a traditional Korean bridal mask becomes the detective's main adversary.";
let count = 0;
s = s.replace(/\{[^{}]*title:"BRIDAL MASK S1EP(\d+)[^"]*"[^{}]*\}/g, (b, n) => {
  const dl = (links[n] || []).find(l => l.includes('mediafire'));
  if (!dl) { console.log('MISS', n); return b; }
  count++;
  return b.replace(/description: "[^"]*"/, `description: "${desc}"`)
          .replace(/watchLink: "[^"]*"/, 'watchLink: ""')
          .replace(/downloadLink: "[^"]*"/, `downloadLink: "${dl}"`);
});
fs.writeFileSync('movies.js', s);
console.log('replaced', count);
