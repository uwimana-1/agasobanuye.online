const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["s8hebxr9aprp","sni1maqv7y65zmp/Vis+A+Vis+S03+E01+Hd.mp4"],
  ["7ue3t4quwezl","b3es1ftv040ipz9/Vis+A+Vis+S03+E02+Hd.mp4"],
  ["k9lpb79zgn3x","jenkqdmntb6pz6u/Vis+A+Vis+S03+E03+Hd.mp4"],
  ["tao67pzb4vib","he9gqo2gi6fprxm/Vis+A+Vis+S03+E04+Hd.mp4"],
  ["8ad8wyqu9bbc","vseonvv6fh7mbqn/Vis+A+Vis+S03+E05+Hd.mp4"],
  ["gaprtr951p5k","iiuo63k9eaqoi5g/Vis+A+Vis+S03+E06+Hd.mp4"],
  ["clogal9vybrq","x7onzf5giyq0n22/Vis+A+Vis+S03+E07+Hd.mp4"],
  ["8yw9deazjljr","49raht2lnioh5wo/Vis+A+Vis+S03+E08+Final+Hd.mp4"]
];
const desc = "Macarena's life goes for a toss when she is convicted to go to prison. She is fragile and innocent and struggles to survive and co-exist with the inmates who are both unwelcoming and revengeful.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11280 + n}",\n    title: "VIS A VIS SEASON 3 S3EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/VISAVISSEASON3.jpeg",\n    description: "${desc}",\n    year: 2018,\n    interpreter: "ROCKY KIMOMO",\n    genre: ["Drama", "Thriller"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
