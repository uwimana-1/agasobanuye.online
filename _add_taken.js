const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["i4ilg65kdkw8","sk8kjwrhzyxf77l/TAKEN_S01_EP_01.mp4"],
  ["xty0yd6e170l","9x6iik3zpynwilk/TAKEN_S01_EP_02.mp4"],
  ["1fn4pq3jre7s","slwwervse7yowyy/TAKEN_S01_EP_03.mp4"],
  ["u5kcsh8djwrd","ta3j152ydd48h31/TAKEN_S01_EP_04.mp4"],
  ["2w4w8kfi7o5j","v9tlb5vuxd67r63/TAKEN_S01_EP_05.mp4"]
];
const desc = "Bryan Mills, a former CIA agent, sets out to take revenge on his enemies after a tragic incident changes his life entirely.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11200 + n}",\n    title: "TAKEN SEASON 1 S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/TAKENSEASON1.jpeg",\n    description: "${desc}",\n    year: 2017,\n    interpreter: "ROCKY KIMOMO",\n    genre: ["Action", "Thriller"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
