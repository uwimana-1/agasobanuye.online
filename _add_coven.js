const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://hgcloud.to/i2eezz1qvqd7","80gn7nduqj7z8z0/Coven+Academy+S1E1.mp4"],
  ["https://hgcloud.to/kt354l4inny1","gr042c6qj33qsd7/Coven+Academy+S1E2.mp4"],
  ["https://hgcloud.to/wgk9c5jfld6n","zd1mzcu7zysswc3/Coven+Academy+S1E3.mp4"],
  ["https://hgcloud.to/zuprfy834rxm","6dwidaerm65r2sn/Coven_Academy_S1E4.mp4"],
  ["https://vsembed.com/6zch7","tn0t937o0ip3orq/coven+AcademyEp5+Hd.mp4"],
  ["https://vsembed.com/n6l0i","z039718k2lurumw/coven+AcademyEp6+Hd.mp4"],
  ["https://vsembed.com/9lpqs","grhhza1othq930o/Coven_Academy_S1E7.mp4"],
  ["https://vsembed.com/ye5dn","yfy7y6rjdyb68an/Coven_Academy_S1E8.mp4"],
  ["https://vsembed.com/b304l","1upi9s1gmipxla9/Coven_Academy_S1E9.mp4"]
];
const desc = "In the haunted heart of New Orleans, three teenage witches and their warlock peers attend an elite magic boarding school where power is currency, secrets are lethal and attraction is a liability.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11070 + n}",\n    title: "COVEN ACADEMY S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/COVENACADEMY.jpeg",\n    description: "${desc}",\n    year: 2026,\n    interpreter: "SKOV",\n    genre: ["Drama", "Fantasy"],\n    watchLink: "${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
