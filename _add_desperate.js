const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["cjdanz6ticva","b26qjisnmfqdcza/Desperate_Lies_Ep1.mp4"],
  ["3seaimpdsucv","qpqxor7k1v3b2g7/Desperate_Lies_ep2.mp4"],
  ["nwztj9rhbcz5","jyjxt4omf9o6m9i/Desperate_Lies_ep3.mp4"],
  ["akatij7vg9xa","rkjbkbfh79cgzpv/Desperate_Lies_ep_4.mp4"]
];
const desc = "Desperate Lies follows Liana, a woman trying to live well whose marriage is falling apart. Through her struggles she makes mistakes that pull her into a darkness of her own making, starting with an affair and a pregnancy whose father she cannot identify.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${10900 + n}",\n    title: "DESPERATE LIES S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/DESPERATELIES.jpeg",\n    description: "${desc}",\n    year: 2026,\n    interpreter: "SANKARA",\n    genre: ["Drama", "Romance"],\n    watchLink: "https://hglink.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
