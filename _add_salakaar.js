const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["tu2wnvn08g13","ymw7oybq5j3530f/SALAKAAR+EP+1+.mp4"],
  ["nnmoqcgm1gk0","oufv3ak71x4ia7c/SALAKAAR+EP+2.mp4"],
  ["hdx95rbsu8d2","52hwoixj0jh2ild/salakaar_ep3.mp4"],
  ["4iqccii3vg1f","3tgs9nsmjnyplae/Salakaar_Ep3_b.mp4"],
  ["a6z2kmvx52hl","p4z44t6kgnyfcvv/Salakaar_Ep4.mp4"],
  ["3pk0m10ioejn","lg2i770h8w4sk8l/Salakaar_Ep5_Final.mp4"]
];
const desc = "A young Indian spy's covert mission interweaves with a veteran spymaster's past, revealing national secrets and hidden truths; through intelligence and determination, they protect India's security amid sacrifice and generational burdens.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11240 + n}",\n    title: "SALAKAAR S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/SALAKAAR.jpeg",\n    description: "${desc}",\n    year: 2020,\n    interpreter: "SKOV",\n    genre: ["Drama", "Thriller", "Action"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
