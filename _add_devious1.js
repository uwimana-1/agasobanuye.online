const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["ut2xddrh1q66","82kj87b4gkp17dp/Devious+Maids+S01e01+Hd.mp4"],
  ["c3b7yu95xwnq","p8x3zyl176dsot9/Devious+Maids+S01e02+Hd.mp4"],
  ["gaihwdk2ilaf","knyl1uz7piuaq8f/Devious+Maids+S01e03+Hd.mp4"],
  ["60ufjg63hnah","pqcdi2f4gshpaj1/Devious_Maids_S01e04_Hd.mp4"],
  ["15owlb71l57u","cscxl2x9od2b7p3/Devious_Maids_S01e05_Hd.mp4"],
  ["rdt8e0v4njam","3bzshkgut67nd1j/Devious_Maids_S01e06_Hd.mp4"],
  ["gdq7dlysum4t","1u8d1bwwt6mb6lf/Devious_Maids_S01e07_Hd.mp4"],
  ["2981phlivtgq","dvz52tphixgstrh/Devious_Maids_S01e08_Hd.mp4"],
  ["0fzz9dygqgx5","lfluh6i3xw8lllq/Devious+Maids+S01e09+Hd.mp4"],
  ["7fk8xd2b8nfv","w7uj76ch2jx26vl/Devious+Maids+S01e010+Hd.mp4"],
  ["63p5q667w4gw","3e1yu1jsgcgk9yi/Devious+Maids+S01e011+Hd.mp4"],
  ["7x353ckwiw09","lwttykytzx2sy5z/Devious+Maids+S01e012+Hd.mp4"],
  ["j36av58iyclj","3m3uo6l1o500r7c/Devious+Maids+S01e013+Hd.mp4"]
];
const desc = "Five Hispanic maids who work in the broken homes of the rich and powerful families that reside in the affluent town of Beverly Hills encounter several hilarious instances in their lives.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11060 + n}",\n    title: "DEVIOUS MAIDS SEASON 1 S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/DEVIOUSMAIDSSEASON1.jpeg",\n    description: "${desc}",\n    year: 2013,\n    interpreter: "ROCKY KIMOMO",\n    genre: ["Drama", "Comedy"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
