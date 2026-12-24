const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["2mkdfrriod2w","0uijoksnkv9g6o8/LUPIN_S02_EP_01_1.mp4"],
  ["9u9sne1b7rzq","pzx44y1zrpm7wkg/LUPIN_S02_EP_02_1.mp4"],
  ["l8942hx38mfb","j4wxqj0h8ooo0fs/LUPIN_S02_EP_03_1.mp4"],
  ["2ydxelonzysz","v7rybdo7hjhgi9m/LUPIN_S02_EP_04_1.mp4"],
  ["pc1uejuw447f","l3vm5inz0in79lc/LUPIN+S02+EP+05_1.mp4"]
];
const desc = "A retelling of the classic French story about Arsène Lupin, the world-famous gentleman thief and master of disguise.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11010 + n}",\n    title: "LUPIN SEASON 2 S2EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/LUPINSEASON2.jpeg",\n    description: "${desc}",\n    year: 2021,\n    interpreter: "ROCKY KIMOMO",\n    genre: ["Drama", "Crime", "Thriller"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
