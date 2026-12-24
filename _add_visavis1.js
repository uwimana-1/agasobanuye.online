const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["8gh8p7p6itq6","qjqkxfxpn315gns/Vis+a+vis+S1E1+Hd.mp4"],
  ["67i49jp20zg8","9ikhf6d154jz602/Vis+a+vis+S1E2.mp4"],
  ["msnq11ds2o70","1yy8gg5noxaxhw9/Vis+a+vis+S1E3+Hd.mp4"],
  ["7g1xzntql4v3","zrwoxjv3wveca9e/Vis+a+vis-S1E4+Hd.mp4"],
  ["ai36ri5va7zf","h92ksdfff82hvce/Vis+a+vis-S1E5+Hd.mp4"],
  ["2smksyi6azi0","7z5w9ndlrkngopb/Vis+a+vis+S1E6+Hd.mp4"],
  ["cjefba8hmrz1","tfv8k9d0dj4lo5j/Vis+a+vis+S1E7+Hd.mp4"],
  ["yt8exq7uwevd","gwluxr4gzfms0pj/Vis+a+vis+S1E8+Hd.mp4"],
  ["8jl1fadde4od","m4qjfozpcsjby4p/Vis+a+vis+S1E9+Hd.mp4"],
  ["ayoxgyryaesu","bqmfyql6d26c01u/Vis+a+vis-S1E10+Hd.mp4"],
  ["zl7nhqt65eha","nqr2045lmaoacwf/Vis+a+vis-S1E11+Hd+N.mp4"],
  ["kjs7ib152no6","619y4ph5mz66oy4/Vis+A+Vis+E12+Hd.mp4"],
  ["gwklyryly900","42bdbludk84s8j6/Vis+A+Vis+E13+Hd.mp4"],
  ["6r2kuw5vobrx","f5zrpw28omc3bdz/Vis+A+Vas+E14+Hd.mp4"],
  ["xosku88rfo4o","8mrbck09jhg9hrm/Vis+A+Vis+E15+Hd.mp4"],
  ["5fc3fr6oudfo","jfnhyatyonvvaa1/Vis_A_Vis_E16_Final_Hd.mp4"]
];
const desc = "Macarena's life goes for a toss when she is convicted to go to prison. She is fragile and innocent and struggles to survive and co-exist with the inmates who are both unwelcoming and revengeful.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11303 + n}",\n    title: "VIS A VIS SEASON 1 S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/VISAVISSEASON1.jpeg",\n    description: "${desc}",\n    year: 2015,\n    interpreter: "ROCKY KIMOMO",\n    genre: ["Drama", "Thriller"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
