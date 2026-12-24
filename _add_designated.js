const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/1","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/1"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/2","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/2"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/3","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/3"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/4","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/4"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/5","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/5"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/6","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/6"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/7","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/7"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/8","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/8"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/9","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/9"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/10","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/10"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/11","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/11"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/12","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/12"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/13","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/13"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/14","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/14"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/15","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/15"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/16","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/16"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/17","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/17"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/18","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/18"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/19","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/19"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/20","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/20"],
  ["https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/21","https://agasobanuyenow.com/watch/tv/designated-survivor-by-rocky/1/21"]
];
const desc = "A low-level Cabinet member becomes President of the United States after a catastrophic attack kills everyone above him in the line of succession.";
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
const base = Math.max(...ids);
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${base + n}",\n    title: "DESIGNATED SURVIVOR S${e[0].split("/").slice(-2)[0]}EP${e[0].split("/").pop()}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/DESIGNATED.jpeg",\n    description: "${desc}",\n    year: 2016,\n    interpreter: "ROCKY",\n    genre: ["Drama", "Mystery", "Thriller"],\n    watchLink: "${e[0]}",\n    downloadLink: "${e[1]}"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
