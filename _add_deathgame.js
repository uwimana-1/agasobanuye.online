const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["iswljzizabeq","mga817e9igc9x7b/Death+Game+Ep1.mp4"],
  ["60xzg18hu7bm","d4n75qsdp84snkp/Death+game+Ep2.mp4"],
  ["hb3ad74fstk3","lu4d8tfidpdmf7f/Death+game+Ep3.mp4"],
  ["blkwi3zb81wf","g58v0p04apyjzti/Death_game_Ep4.mp4"],
  ["xz9xs3rg5cav","h06ckf0df4egp9h/Death+game+Ep5.mp4"],
  ["rswosfb0zczi","qodocyf81229sxc/Death+game+Ep6.mp4"],
  ["2lwjd09sgkua","l8jkonoy10nzuxt/Death+game+Ep7.mp4"],
  ["w2ldcro748bn","306io9sw8xrwt8y/Death+game+Ep8.mp4"]
];
const desc = "Faced with a series of failures, a man contemplates suicide. However, he must experience death several times in other lives to have another chance to survive.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${10600 + n}",\n    title: "DEATH GAME S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/DEATHGAME.jpeg",\n    description: "${desc}",\n    year: 2026,\n    interpreter: "SANKARA",\n    genre: ["Drama"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
