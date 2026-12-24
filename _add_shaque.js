const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://hgcloud.to/44b0qb4rdc3a","9nw02886i6vmgew/SHAQUE+Ep1.mp4"],
  ["https://hgcloud.to/u16pjdwk4pog","1vd87589io39n2h/SHAQUE+EP2.mp4"],
  ["https://hgcloud.to/389ook2l5jeg","hpaq77ejtqaioha/SHAQUE+EP3.mp4"],
  ["https://www.mediafire.com/file/otwbsnt5vzyqpg5/SHAQUE+EP4.mp4/file","otwbsnt5vzyqpg5/SHAQUE+EP4.mp4"],
  ["https://hgcloud.to/bknvuh0gg2ez","h6mw0omsw4p7k7h/SHAQUE+EP5.mp4"],
  ["https://hgcloud.to/5b14uimtyg7s","n1og1d848bujd6u/SHAQUE+EP6.mp4"],
  ["https://hgcloud.to/2q2fxdc844p5","fm6404ly9levr9e/SHAQUE+EP7+FINAL.mp4"]
];
const desc = "Shaque: Trust No One is a Hindi-language mystery thriller television series written and directed by Rensil D'Silva. Produced by Siddharth P. Malhotra and Sapna Malhotra under Alchemy Productions.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11210 + n}",\n    title: "SHAQUE S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/SHAQUE.jpeg",\n    description: "${desc}",\n    year: 2025,\n    interpreter: "GENIUS",\n    genre: ["Drama", "Thriller", "Mystery"],\n    watchLink: "${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
