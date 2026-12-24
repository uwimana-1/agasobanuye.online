const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://agasobanuyenow.com/watch/tv/gumiho:-tale-of-the-fox%27s-child-by-rocky/1/1","https://agasobanuyenow.com/watch/tv/gumiho:-tale-of-the-fox%27s-child-by-rocky/1/1"],
  ["https://agasobanuyenow.com/watch/tv/gumiho:-tale-of-the-fox%27s-child-by-rocky/1/2","https://agasobanuyenow.com/watch/tv/gumiho:-tale-of-the-fox%27s-child-by-rocky/1/2"],
  ["https://agasobanuyenow.com/watch/tv/gumiho:-tale-of-the-fox%27s-child-by-rocky/1/3","https://agasobanuyenow.com/watch/tv/gumiho:-tale-of-the-fox%27s-child-by-rocky/1/3"],
  ["https://agasobanuyenow.com/watch/tv/gumiho:-tale-of-the-fox%27s-child-by-rocky/1/4","https://agasobanuyenow.com/watch/tv/gumiho:-tale-of-the-fox%27s-child-by-rocky/1/4"]
];
const desc = "The legendary gumiho or nine-tailed fox, Goo San Daek, leaves her husband after his betrayal renders her unable to shape shift. She takes her nine-year-old daughter, Yeon Yi, who has yet to gain the ability to use her gumiho powers, to a village in order to protect her.";
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
const base = Math.max(...ids);
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${base + n}",\n    title: "GUMIHO: TALE OF THE FOX'S CHILD S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/GUMIHO.jpeg",\n    description: "${desc}",\n    year: 2010,\n    interpreter: "ROCKY",\n    genre: ["Fantasy", "Drama"],\n    watchLink: "${e[0]}",\n    downloadLink: "${e[1]}"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
