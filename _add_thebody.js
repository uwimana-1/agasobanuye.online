const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://agasobanuyenow.com/watch/tv/the-body-by-di/1/1","https://agasobanuyenow.com/watch/tv/the-body-by-di/1/1"],
  ["https://agasobanuyenow.com/watch/tv/the-body-by-di/1/2","https://agasobanuyenow.com/watch/tv/the-body-by-di/1/2"],
  ["https://agasobanuyenow.com/watch/tv/the-body-by-di/1/3","https://agasobanuyenow.com/watch/tv/the-body-by-di/1/3"],
  ["https://agasobanuyenow.com/watch/tv/the-body-by-di/1/4","https://agasobanuyenow.com/watch/tv/the-body-by-di/1/4"],
  ["https://agasobanuyenow.com/watch/tv/the-body-by-di/1/5","https://agasobanuyenow.com/watch/tv/the-body-by-di/1/5"],
  ["https://agasobanuyenow.com/watch/tv/the-body-by-di/1/6","https://agasobanuyenow.com/watch/tv/the-body-by-di/1/6"],
  ["https://agasobanuyenow.com/watch/tv/the-body-by-di/1/7","https://agasobanuyenow.com/watch/tv/the-body-by-di/1/7"],
  ["https://agasobanuyenow.com/watch/tv/the-body-by-di/1/8","https://agasobanuyenow.com/watch/tv/the-body-by-di/1/8"]
];
const desc = "On Halloween night, an all-girls dance squad tumbles into Catholic guilt, unholy desires, and ghostly visions when an initiation goes to hell.";
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
const base = Math.max(...ids);
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${base + n}",\n    title: "THE BODY S1EP${e[0].split("/").pop()}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/THEBODY.jpeg",\n    description: "${desc}",\n    year: 2026,\n    interpreter: "DI",\n    genre: ["Teen Drama", "Horror"],\n    watchLink: "${e[0]}",\n    downloadLink: "${e[1]}"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
