const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const u = "https://agasobanuyenow.com/watch/tv/sisters%27-feud-by-rocky/1/";
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
let id = Math.max(...ids);
let entries = '';
for (let n = 4; n <= 20; n++) {
  entries += `  {\n    id: "${++id}",\n    title: "SISTERS FEUD EP${n}",\n    type: "Series",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/SISTERS.jpeg",\n    description: "A romance series following two sisters caught in a bitter feud.",\n    year: 2026,\n    interpreter: "ROCKY",\n    genre: ["Series", "Romance"],\n    watchLink: "${u}${n}",\n    downloadLink: "${u}${n}"\n  },\n`;
}
const anchor = s.indexOf('title: "SISTERS FEUD EP3"');
const end = s.indexOf('\n  },\n', anchor) + '\n  },\n'.length;
s = s.slice(0, end) + entries + s.slice(end);
fs.writeFileSync('movies.js', s);
console.log('added', 17);
