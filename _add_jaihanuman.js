const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
const entry = `  {\n    id: "${Math.max(...ids) + 1}",\n    title: "JAI HANUMAN 2026",\n    type: "MOVIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/JAIHANUMAN.jpeg",\n    description: "Time has come to fulfill the promise that Hanumanji made to Prabhu Shri Ram.",\n    year: 2026,\n    interpreter: "KAPPO",\n    genre: ["Action"],\n    watchLink: "https://agasobanuyenow.com/movies/jai-hanuman-by-kappo/watch",\n    downloadLink: "https://agasobanuyenow.com/movies/jai-hanuman-by-kappo/watch"\n  },\n`;
s = s.replace(/\n  \];\s*$/, '\n' + entry + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added 1');
