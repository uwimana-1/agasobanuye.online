const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/1","https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/1"],
  ["https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/2","https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/2"],
  ["https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/3","https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/3"],
  ["https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/4","https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/4"],
  ["https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/5","https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/5"],
  ["https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/6","https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/6"],
  ["https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/7","https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/7"],
  ["https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/8","https://agasobanuyenow.com/watch/tv/carrie-by-perfect/1/8"]
];
const desc = "After her father's sudden death, sheltered teenager Carrie White, raised by her domineering mother, enters public high school, where she faces a viral bullying scandal and the awakening of mysterious telekinetic powers.";
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
const base = Math.max(...ids);
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${base + n}",\n    title: "CARRIE S${e[0].split("/").slice(-2)[0]}EP${e[0].split("/").pop()}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/CARRIE.jpeg",\n    description: "${desc}",\n    year: 2026,\n    interpreter: "PERFECT",\n    genre: ["Drama", "Horror"],\n    watchLink: "${e[0]}",\n    downloadLink: "${e[1]}"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
