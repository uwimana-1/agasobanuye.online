const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["12v5aj0omdqh","z8uglfh2qr2bfsz/Vis_A_Vis_S4e1_Hd.mp4"],
  ["d1d43ckjuz3t","m659v5erly9g22q/Vis_A_Vis_S4e2_Hd.mp4"],
  ["2ttbo9tgcymk","c14d98rloksavha/Vis_A_Vis_S4e3_Hd.mp4"],
  ["i84hlktl93vw","mtrwsv5nazns8c2/Vis_A_Vis_S4e4_Hd.mp4"],
  ["cuygbep7dea1","oc3nypjpdmtkghi/Vis_A_Vis_S4e5_Hd.mp4"],
  ["wwjlb4hxz3eg","gqteeokmxdiio53/Vis_A_Vis_S4e6_Hd.mp4"],
  ["1d5zgbpy90nx","fn18ovsy18a3982/Vis_A_Vis_S4e7_Hd.mp4"],
  ["qsucb7m8hhcu","guknj4yw3wm4tg0/Vis_A_Vis_S4e8_Final_Hd.mp4"]
];
const desc = "Macarena's life goes for a toss when she is convicted to go to prison. She is fragile and innocent and struggles to survive and co-exist with the inmates who are both unwelcoming and revengeful.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11270 + n}",\n    title: "VIS A VIS SEASON 4 S4EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/VISAVISSEASON4.jpeg",\n    description: "${desc}",\n    year: 2019,\n    interpreter: "ROCKY KIMOMO",\n    genre: ["Drama", "Thriller"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
