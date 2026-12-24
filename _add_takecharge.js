const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://agasobanuyenow.com/watch/tv/take-charge-of-my-heart-by-yusufu/1/1","https://agasobanuyenow.com/watch/tv/take-charge-of-my-heart-by-yusufu/1/1"],
  ["https://agasobanuyenow.com/watch/tv/take-charge-of-my-heart-by-yusufu/1/2","https://agasobanuyenow.com/watch/tv/take-charge-of-my-heart-by-yusufu/1/2"],
  ["https://agasobanuyenow.com/watch/tv/take-charge-of-my-heart-by-yusufu/1/3","https://agasobanuyenow.com/watch/tv/take-charge-of-my-heart-by-yusufu/1/3"],
  ["https://agasobanuyenow.com/watch/tv/take-charge-of-my-heart-by-yusufu/1/4","https://agasobanuyenow.com/watch/tv/take-charge-of-my-heart-by-yusufu/1/4"],
  ["https://agasobanuyenow.com/watch/tv/take-charge-of-my-heart-by-yusufu/1/5","https://agasobanuyenow.com/watch/tv/take-charge-of-my-heart-by-yusufu/1/5"],
  ["https://agasobanuyenow.com/watch/tv/take-charge-of-my-heart-by-yusufu/1/6","https://agasobanuyenow.com/watch/tv/take-charge-of-my-heart-by-yusufu/1/6"]
];
const desc = "A corporate heir with an artificial heart meets a woman who's literally electric. They strike a deal that makes his heart beat — in more ways than one.";
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
const base = Math.max(...ids);
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${base + n}",\n    title: "TAKE CHARGE OF MY HEART S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/TAKECHARGE.jpeg",\n    description: "${desc}",\n    year: 2026,\n    interpreter: "YUSUFU",\n    genre: ["Sci-Fi", "Comedy", "Drama"],\n    watchLink: "${e[0]}",\n    downloadLink: "${e[1]}"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
