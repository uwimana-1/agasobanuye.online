const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://hgcloud.to/zqg8xmp0phsb","tclzzfqgfrs054n/LUPIN+S04+EP01__.mp4"],
  ["https://hgcloud.to/qsw995hbl0rj","c7u1ugqo031l8zz/LUPIN_S04_EP02__.mp4"],
  ["https://hgcloud.to/ncz9kfyvnpkn","lzaibqveebz6x6x/LUPIN+S04+EP03___.mp4"],
  ["https://vsembed.com/70n3x","8u2e672nmvcryhj/Lupin+S4+Ep4+Hd.mp4"],
  ["https://vsembed.com/1f8wv","phqn8j7d82nifhb/Lupin+S4+Ep5+Hdmp4.mp4"],
  ["https://vsembed.com/dvmfb","z8z56ta8qjpi1s9/Lupin_S4_Ep6_Hd.mp4"],
  ["https://vsembed.com/s545k","tkcd9d7a3v3nslm/LUPIN+S04+EP7.mp4"],
  ["https://vsembed.com/xub3z","2hss0u1nhpu1fr2/Lupin+S4+Ep8+Final.mp4"]
];
const desc = "A retelling of the classic French story about Arsène Lupin, the world-famous gentleman thief and master of disguise.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11020 + n}",\n    title: "LUPIN SEASON 4 S4EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/LUPINSEASON4.jpeg",\n    description: "${desc}",\n    year: 2021,\n    interpreter: "ROCKY KIMOMO",\n    genre: ["Drama", "Crime", "Thriller"],\n    watchLink: "${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
