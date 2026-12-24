const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
const entry = `  {\n    id: "${Math.max(...ids) + 1}",\n    title: "THE ELDER SCROLLS 2026",\n    type: "MOVIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/ELDERSCROLLS.jpeg",\n    description: "The Elder Scrolls is a series of action role-playing video games primarily developed by Bethesda Game Studios and published by Bethesda Softworks. The series focuses on free-form gameplay in an open world.",\n    year: 2026,\n    interpreter: "FRED",\n    genre: ["Action"],\n    watchLink: "https://agasobanuyenow.com/movies/the-elder-scrolls-by-fred/watch",\n    downloadLink: "https://agasobanuyenow.com/movies/the-elder-scrolls-by-fred/watch"\n  },\n`;
s = s.replace(/\n  \];\s*$/, '\n' + entry + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added 1');
