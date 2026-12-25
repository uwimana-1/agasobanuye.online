const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
const entry = `  {\n    id: "${Math.max(...ids) + 1}",\n    title: "KENA: BRIDGE OF SPIRITS 2026",\n    type: "MOVIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/KENA.jpeg",\n    description: "Kena, a young Spirit Guide, travels to an abandoned village in search of the sacred mountain shrine. She struggles to uncover the secrets of this forgotten community hidden in an overgrown forest where wandering spirits are trapped.",\n    year: 2026,\n    interpreter: "MR.NICE",\n    genre: ["Action", "Adventure", "Fantasy"],\n    watchLink: "https://agasobanuyenow.com/movies/kena:-bridge-of-spirits-by-mr.nice/watch",\n    downloadLink: "https://agasobanuyenow.com/movies/kena:-bridge-of-spirits-by-mr.nice/watch"\n  },\n`;
s = s.replace(/\n  \];\s*$/, '\n' + entry + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added 1');
