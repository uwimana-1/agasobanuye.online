const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["rq1ms7e1tew2","qinwj78gkrt2t98/The+girlfriend.mp4"],
  ["kiykc89fu35j","jiskxoqadyc8tkp/The+girlfriend+S01+Ep2+Hd.mp4"],
  ["p906sml0y1zh","g96iuvji296o7et/The+girlfriend+S01+Ep3+Hd.mp4"],
  ["d3ctu3phdcel","ckthququ81t6x7j/The+girlfriend+S01+Ep4+Hd.mp4"],
  ["4mo9wogypxvp","vb6gqzkvnel04k1/The+girlfriend+S01+Ep5+Hd.mp4"],
  ["r1d7ck0rjtvm","xute14jfmbj1clc/The+Girlfriend+Ep6.mp4"]
];
const desc = "A romantic drama series about love, jealousy and relationships.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${10700 + n}",\n    title: "THE GIRLFRIEND S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/THEGIRLFRIEND.jpeg",\n    description: "${desc}",\n    year: 2026,\n    interpreter: "SANKARA",\n    genre: ["Romance", "Drama"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
