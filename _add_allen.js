const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
const entry = `  {\n    id: "${Math.max(...ids) + 1}",\n    title: "ALLEN 2026",\n    type: "MOVIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/ALLEN.jpeg",\n    description: "Petey's childhood best friend, an alien named Allen, vanished without goodbye. Two decades later, Allen returns with a secret that could change the world, forcing Petey to finally grow up and help save it.",\n    year: 2026,\n    interpreter: "MUNGELI",\n    genre: ["Comedy", "Science Fiction"],\n    watchLink: "https://agasobanuyenow.com/movies/allen-by-mungeli/watch",\n    downloadLink: "https://agasobanuyenow.com/movies/allen-by-mungeli/watch"\n  },\n`;
s = s.replace(/\n  \];\s*$/, '\n' + entry + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added 1');
