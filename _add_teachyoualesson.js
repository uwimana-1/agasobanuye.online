const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://hgcloud.to/rkcsuqn0s1ro","https://www.mediafire.com/file/0hu04xih8gm6a6c/TEACH+LEASSON+S01+E01.mp4/file"],
  ["https://hgcloud.to/6xtfga0k44qs","https://www.mediafire.com/file/2m709vv624cjzb8/TEACH+LEASSON+E2+.mp4/file"],
  ["https://hgcloud.to/6ri4zyinxxnv","https://www.mediafire.com/file/yew4563bfrsvvjx/TEACH+LEASSON+E03.mp4/file"],
  ["https://avcaption.com/watch/e97e9a3a09b7a653e7adc245b477c4fe","https://www.mediafire.com/file/v82r7a1eu8lrwma/TEACH+A+LESSON+EP+04__+.mp4/file"]
];
const desc = "When respect collapses in schools, unconventional inspectors arrive to set things right, with sharp, no-nonsense lessons you won't find in textbooks.";
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
const base = Math.max(...ids);
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${base + n}",\n    title: "TEACH YOU A LESSON S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/TEACHYOUALESSON.jpeg",\n    description: "${desc}",\n    year: 2024,\n    interpreter: "ROCKY KIMOMO",\n    genre: ["Drama", "Action"],\n    watchLink: "${e[0]}",\n    downloadLink: "${e[1]}"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
