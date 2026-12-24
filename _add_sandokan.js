const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://agasobanuyenow.com/watch/tv/sandokan-by-jonathan/1/1","https://agasobanuyenow.com/watch/tv/sandokan-by-jonathan/1/1"],
  ["https://agasobanuyenow.com/watch/tv/sandokan-by-jonathan/1/2","https://agasobanuyenow.com/watch/tv/sandokan-by-jonathan/1/2"],
  ["https://agasobanuyenow.com/watch/tv/sandokan-by-jonathan/1/3","https://agasobanuyenow.com/watch/tv/sandokan-by-jonathan/1/3"],
  ["https://agasobanuyenow.com/watch/tv/sandokan-by-jonathan/1/4","https://agasobanuyenow.com/watch/tv/sandokan-by-jonathan/1/4"],
  ["https://agasobanuyenow.com/watch/tv/sandokan-by-jonathan/1/6","https://agasobanuyenow.com/watch/tv/sandokan-by-jonathan/1/6"],
  ["https://agasobanuyenow.com/watch/tv/sandokan-by-jonathan/1/7","https://agasobanuyenow.com/watch/tv/sandokan-by-jonathan/1/7"],
  ["https://agasobanuyenow.com/watch/tv/sandokan-by-jonathan/1/8","https://agasobanuyenow.com/watch/tv/sandokan-by-jonathan/1/8"]
];
const desc = "Sandokan is a Malaysian pirate who, along with his friend Yanez and their crew, attacks the British forces from his island of Mompracem. During his adventures, he falls in love with Lady Marianna Guillonk, an English-Italian aristocrat.";
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
const base = Math.max(...ids);
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${base + n}",\n    title: "SANDOKAN S1EP${e[0].split("/").pop()}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/SANDOKAN.jpeg",\n    description: "${desc}",\n    year: 2025,\n    interpreter: "JONATHAN",\n    genre: ["Action", "Adventure", "Drama"],\n    watchLink: "${e[0]}",\n    downloadLink: "${e[1]}"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
