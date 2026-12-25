const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = JSON.parse(process.argv[2]);
const desc = "Written, directed and executive produced by Tyler Perry, 'The Oval' is a political drama series. It tells the story of U.S. President Hunter Franklin and first lady Victoria Franklin, a power-hungry interracial couple who present a perfect facade to the world while indulging in wildly scandalous behavior behind closed doors.";
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
let nextId = Math.max(...ids) + 1;
let count = 0;
eps.forEach(([watch, dl], i) => {
  const n = i + 1;
  const re = new RegExp('\\{[^{}]*title:" THE OVAL S2EP' + n + '"[^{}]*\\}', 's');
  if (re.test(s)) {
    s = s.replace(re, b => { count++; return b
      .replace(/description: "[^"]*"/, `description: "${desc}"`)
      .replace(/watchLink: "[^"]*"/, `watchLink: "${watch}"`)
      .replace(/downloadLink: "[^"]*"/, `downloadLink: "${dl}"`); });
  } else {
    const prev = new RegExp('(\\{[^{}]*title:" THE OVAL S2EP' + (n - 1) + '"[^{}]*\\},)', 's');
    const entry = `
  {
    id: "${nextId++}",
    title:" THE OVAL S2EP${n}",
    type: "Series",
    isFeatured: true,
    isPopular: true,
    poster: "images/OVAL.jpg",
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
