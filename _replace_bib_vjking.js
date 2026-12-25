const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const vj = [];
s = s.replace(/\n  \{\n    id: "\d+",\n    title: "BEAUTY IN BLACK SEASON 3 VJ KING S3EP(\d+)",[\s\S]*?watchLink: "([^"]+)",\n    downloadLink: "([^"]+)"\n  \},/g, (m, n, w, d) => { vj[+n] = [w, d]; return ''; });
let count = 0;
for (let n = 1; n <= 8; n++) {
  const re = new RegExp('(\\{[^{}]*title: "BEAUTY IN BLACK S3E' + n + '"[^{}]*\\})', 's');
  s = s.replace(re, b => { count++; return b
    .replace(/interpreter: "[^"]*"/, 'interpreter: "VJ KING"')
    .replace(/watchLink: "[^"]*"/, `watchLink: "${vj[n][0]}"`)
    .replace(/downloadLink: "[^"]*"/, `downloadLink: "${vj[n][1]}"`); });
}
fs.writeFileSync('movies.js', s);
console.log('replaced', count);
