const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = JSON.parse(process.argv[2]);
const desc = "A teenager enlists his three best friends to hunt for a legendary treasure linked to his father's disappearance.";
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
let nextId = Math.max(...ids) + 1;
let count = 0;
eps.forEach(([watch, dl], i) => {
  const n = i + 1;
  const re = new RegExp('\\{[^{}]*title:" OUTER BANKS S5EP' + n + '"[^{}]*\\}', 's');
  if (re.test(s)) {
    s = s.replace(re, b => { count++; return b
      .replace(/description: "[^"]*"/, `description: "${desc}"`)
      .replace(/watchLink: "[^"]*"/, `watchLink: "${watch}"`)
      .replace(/downloadLink: "[^"]*"/, `downloadLink: "${dl}"`); });
  } else {
    const prev = new RegExp('(\\{[^{}]*title:" OUTER BANKS S5EP' + (n - 1) + '"[^{}]*\\},)', 's');
    const entry = `
  {
    id: "${nextId++}",
    title:" OUTER BANKS S5EP${n}",
    type: "Series",
    isFeatured: true,
    isPopular: true,
    poster: "images/OUTER.jpeg",
    description: "${desc}",
    year: 2026,
    interpreter: "ROCKY",
    genre: ["Series", ],
    watchLink: "${watch}",
    downloadLink: "${dl}"
  },`;
    s = s.replace(prev, m => { count++; return m + entry; });
  }
});
fs.writeFileSync('movies.js', s);
console.log('updated/added', count);
