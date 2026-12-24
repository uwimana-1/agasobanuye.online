const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://agasobanuyenow.com/watch/tv/the-blue-road-by-yusufu/1/1","https://agasobanuyenow.com/watch/tv/the-blue-road-by-yusufu/1/1"],
  ["https://agasobanuyenow.com/watch/tv/the-blue-road-by-yusufu/1/2","https://agasobanuyenow.com/watch/tv/the-blue-road-by-yusufu/1/2"],
  ["https://agasobanuyenow.com/watch/tv/the-blue-road-by-yusufu/1/3","https://agasobanuyenow.com/watch/tv/the-blue-road-by-yusufu/1/3"],
  ["https://agasobanuyenow.com/watch/tv/the-blue-road-by-yusufu/1/4","https://agasobanuyenow.com/watch/tv/the-blue-road-by-yusufu/1/4"],
  ["https://agasobanuyenow.com/watch/tv/the-blue-road-by-yusufu/1/5","https://agasobanuyenow.com/watch/tv/the-blue-road-by-yusufu/1/5"],
  ["https://agasobanuyenow.com/watch/tv/the-blue-road-by-yusufu/1/6","https://agasobanuyenow.com/watch/tv/the-blue-road-by-yusufu/1/6"],
  ["https://agasobanuyenow.com/watch/tv/the-blue-road-by-yusufu/1/8","https://agasobanuyenow.com/watch/tv/the-blue-road-by-yusufu/1/8"]
];
const desc = "Two detectives join forces when brutal murders and cryptic messages surface across borders — but the deadly truth lurks dangerously close.";
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
const base = Math.max(...ids);
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${base + n}",\n    title: "THE BLUE ROAD S1EP${e[0].split("/").pop()}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/BLUEROAD.jpeg",\n    description: "${desc}",\n    year: 2026,\n    interpreter: "YUSUFU",\n    genre: ["Crime", "Mystery"],\n    watchLink: "${e[0]}",\n    downloadLink: "${e[1]}"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
