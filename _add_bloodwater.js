const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/1/1","https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/1/1"],
  ["https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/1/2","https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/1/2"],
  ["https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/1/3","https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/1/3"],
  ["https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/1/4","https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/1/4"],
  ["https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/1/5","https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/1/5"],
  ["https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/1/6","https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/1/6"],
  ["https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/2/1","https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/2/1"],
  ["https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/2/2","https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/2/2"],
  ["https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/2/3","https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/2/3"],
  ["https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/2/4","https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/2/4"],
  ["https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/2/5","https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/2/5"],
  ["https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/2/6","https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/2/6"],
  ["https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/2/7","https://agasobanuyenow.com/watch/tv/blood-and-water-by-nyabami/2/7"]
];
const desc = "A local teen uncovers her family's secret past and navigates the complicated world of a South African high school.";
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
const base = Math.max(...ids);
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${base + n}",\n    title: "BLOOD AND WATER S${e[0].split("/").slice(-2)[0]}EP${e[0].split("/").pop()}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/BLOODWATER.jpeg",\n    description: "${desc}",\n    year: 2020,\n    interpreter: "NYABAMI",\n    genre: ["Teen Drama", "Mystery"],\n    watchLink: "${e[0]}",\n    downloadLink: "${e[1]}"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
