const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["9gi2z62ety3b","33jiiak998oig65/CHOSEN_S2_EP1.mp4"],
  ["dacxfvo1zhii","t4oa24dr7elhxbe/CHOSEN_S2_EP2.mp4"],
  ["x0tnb438hq5d","7pdvv1e4amk2yeq/CHOSEN_S2_EP3.mp4"]
];
const desc = "Jesus, the son of a carpenter, helps numerous people, including a fisherman and a woman battling demons. Moreover, He preaches to all who lend Him their ears.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11050 + n}",\n    title: "THE CHOSEN SEASON 2 S2EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/THECHOSENSEASON2.jpeg",\n    description: "${desc}",\n    year: 2021,\n    interpreter: "MUSSA SAVIMBI",\n    genre: ["Drama", "History"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
