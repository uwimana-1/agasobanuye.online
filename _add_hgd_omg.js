const fs = require('fs');
let s = fs.readFileSync('newmovies.js', 'utf8');
// [suffix, mediafire key, filename]
const eps = [
  ["18", "vg38x98tkcbk1v2", "HONG_GIL_DONG_EP18.mp4"],
  ["19A", "14axzb5tomqe0ns", "HONG_GIL_DONG_EP19A.mp4"],
  ["19B", "hfp91ojovfhqfbs", "HONG_GIL_DONG_EP19B.mp4"],
  ["20A", "gc08rs9u96yxcty", "HONG_GIL_DONG_EP20A.mp4"],
  ["20B", "48h4htkklte2pw2", "HONG_GIL_DONG_EP20B.mp4"],
  ["21A", "4s0e1n5fbzgs9np", "HONG_GIL_DONG_EP21A.mp4"],
  ["21B", "hrqrn14mf00b140", "HONG_GIL_DONG_EP21B.mp4"],
  ["22A", "7ssbj5suieozge8", "HONG_GIL_DONG_EP22A.mp4"],
  ["22B", "xxxf3ffeapd9yyn", "HONG_GIL_DONG_EP22B.mp4"],
  ["23A", "c78ot6eqp9a8ub1", "HONG_GIL_DONG_EP23A.mp4"],
  ["23B", "lf8vsslidtt82lw", "HONG_GIL_DONG_EP23B.mp4"],
  ["24", "c86nmm7zoupjy9v", "HONG_GIL_DONG_EP24B.mp4"],
  ["25", "xtegob9cv6xfcb8", "HONG_GIL_DONG_EP25B.mp4"],
  ["26", "bxu9scp1bbtllp5", "HONG_GIL_DONG_EP26B.mp4"],
  ["27A", "ykz0x29s9ae8h2h", "HONG_GIL_DONG_EP27A.mp4"],
  ["27B", "cw7uvs3tv7td2wk", "HONG_GIL_DONG_EP27B.mp4"],
  ["28A", "a2nlex27djylz1m", "HONG_GIL_DONG_EP28A.mp4"],
  ["28B", "iy08qbkn7lskuqg", "HONG_GIL_DONG_EP28B.mp4"],
  ["29A", "rhgno78173j6szg", "HONG_GIL_DONG_EP29C.mp4"],
  ["29B", "rreylzhcyzvj6ei", "HONG_GIL_DONG_EP29D.mp4"],
  ["30A", "qjjcisbfosb9a6j", "HONG_GIL_DONG_EP30A_final.mp4"],
  ["30B", "7wlwtuz9rzy3m6h", "HONG_GIL_DONG_EP30B_final.mp4"]
];
const desc = "Hong Gil-dong (also known as Hong Gil-dong, the Hero) is a 24-episode 2008 South Korean historical comedy-drama that aired on KBS2. Loosely adapted from the classic Joseon-era novel about a Robin Hood-style outcast, the series blends action, romance, and modern comedic touches.";
let entries = '';
eps.forEach((e, i) => {
  const link = `https://www.mediafire.com/file/${e[1]}/${e[2]}/file`;
  entries += `  {\n    id: "${120150 + i}",\n    title: "HONG GIL DONG THE HERO S1EP${e[0]}",\n    type: "Series",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/HONGGILDONG.jpeg",\n    description: "${desc}",\n    year: 2008,\n    interpreter: "JUNIOR GITI",\n    genre: ["Drama", "Comedy", "Action", "Romance"],\n    watchLink: "${link}",\n    downloadLink: "${link}"\n  },\n`;
});
s = s.replace(/\n\);\s*$/, '\n' + entries + ');\n');
fs.writeFileSync('newmovies.js', s);
console.log('added', eps.length);
