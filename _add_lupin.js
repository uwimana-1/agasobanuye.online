const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["3od20tu91y7w","7ytn9iy3ajeq840/LUPIN_S03_EP_01.mp4"],
  ["vlnj6v5t8bph","bf0szqpz4eipm6y/LUPIN_S03_EP_02.mp4"],
  ["iu17hkvhn5tk","a7wrppejo7ubgv0/LUPIN+S03+EP+3.mp4"],
  ["6pur61579s7e","z1xh84mvdmin74c/LUPIN_S03_EP_04.mp4"],
  ["5njkl6o49jv9","wt79y8ghabi8q7e/LUPIN_S03_EP_05.mp4"],
  ["vbx33mqvxpc2","ogeozq006lvuz5x/LUPIN_S03_EP_06.mp4"],
  ["xwa7plkqmh70","2lqnduv43vy4erw/LUPIN+S03+EP07__.mp4"]
];
const desc = "A retelling of the classic French story about Arsène Lupin, the world-famous gentleman thief and master of disguise.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11000 + n}",\n    title: "LUPIN SEASON 3 S3EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/LUPINSEASON3.jpeg",\n    description: "${desc}",\n    year: 2021,\n    interpreter: "ROCKY KIMOMO",\n    genre: ["Drama", "Crime", "Thriller"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
