const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["dgs2wsdzbz5f","2y4p5uh92avwk9e/Oasis_Ep1.mp4"],
  ["n25u2k6yuarx","w617dfnlygyhok6/Oasis_Ep2.mp4"],
  ["3wgi8fe2llsz","crcmu0fdyp9shw3/Oasis_Ep3.mp4"]
];
const desc = "Oasis is the most luxurious vacation resort in the country - a paradise for the wealthiest families; everything falls apart when the police storm in to investigate a mysterious disappearance; until it is solved, no one is allowed to leave the resort.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11260 + n}",\n    title: "OASIS S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/OASIS.jpeg",\n    description: "${desc}",\n    year: 2025,\n    interpreter: "DYLAN",\n    genre: ["Drama", "Mystery"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
