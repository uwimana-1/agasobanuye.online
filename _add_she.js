const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["k65o9v493sjd","82jpxrc3cm1tedp/SHE_S01E01.mp4"],
  ["yg5t2aqkgieu","dcmhp3nqdvec8eb/SHE_S01E02.mp4"],
  ["w5pdjwcbg60h","fh41g46gfg0sdya/SHE_S01E03.mp4"],
  ["drq7z9kqvdzm","44yklnuk4qf92ni/SHE_S01E04.mp4"],
  ["k96xfdoy44dt","2zuczo9rurkp4x1/SHE_S01E05.mp4"],
  ["wv0m1x4v7rjk","3dd4ww4u834e9sp/SHE_S01E06.mp4"],
  ["wym4894tsyxk","k4aflk60c92l5ae/SHE_S01E7_FINAL.mp4"]
];
const desc = "An undercover assignment becomes a timid Mumbai constable's road to empowerment, as she realizes her potential.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11080 + n}",\n    title: "SHE S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/SHE.jpeg",\n    description: "${desc}",\n    year: 2024,\n    interpreter: "NYABAMI",\n    genre: ["Action", "Drama", "Thriller"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
