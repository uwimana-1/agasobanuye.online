const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["7z67z8xylj7e","rdtn3grx4kpef8q/Devious+Maids+S02e01+Hd.mp4"],
  ["urd66vg8n8ih","ma8zqxsxgmdogew/Devious+Maids+S02e02+Hd.mp4"],
  ["2vx6j2hl9bss","t3zeflrtjc6zaur/Devious+Maids+S02e03+Hd.mp4"],
  ["kyhuza2x387l","pr4igfty8w146g5/Devious_Maids_S02e05_Hd.mp4"],
  ["0rbzpx6mwdcx","bqjmhuf9cj2o2gf/Devious_Maids_S02e06_Hd.mp4"],
  ["gjivu0vd6fcn","ax5hliyh99f03yc/Devious_Maids_S02e07_Hd.mp4"],
  ["a7pjkhhacqu4","e06tsj7c4jv7523/Devious_Maids_S02e08_Hd.mp4"],
  ["7zyfg3elvqox","ft6b42oz94hx4oi/Devious+Maids+S02e09+Hd.mp4"],
  ["7uw2dxmityhb","lup2dme3rru6nsi/Devious+Maids+S02e010+Hd.mp4"],
  ["zrx9qtpke6d2","0vjvfmm1evkadvh/Devious+Maids+S02e011+Hd.mp4"]
];
const desc = "Five Hispanic maids who work in the broken homes of the rich and powerful families that reside in the affluent town of Beverly Hills encounter several hilarious instances in their lives.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11030 + n}",\n    title: "DEVIOUS MAIDS SEASON 2 S2EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/DEVIOUSMAIDSSEASON2.jpeg",\n    description: "${desc}",\n    year: 2016,\n    interpreter: "ROCKY KIMOMO",\n    genre: ["Drama", "Comedy"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
