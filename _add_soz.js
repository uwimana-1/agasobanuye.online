const fs = require('fs');
let s = fs.readFileSync('newmovies.js', 'utf8');
const eps = [
  ["kf6cmdja8wdb", "745vsopwakb27yk", "S.O.Z_EP1.mp4"],
  ["t5wkzvmftjf9", "1mmrjntc9o2r9i5", "S.O.Z_EP2.mp4"],
  ["5mzwf4a3uj7x", "ac7irjy7z26e81u", "S.O.Z_EP3.mp4"],
  ["su4ogjs6tja9", "w18txd26d6ovhxx", "S.O.Z_EP5.mp4"],
  ["6q7t059166lm", "kegrvh7itteyjmz", "S.O.Z_EP6.mp4"],
  ["jjboitpwgfqo", "r7zhi7d1uqbbx1j", "S.O.Z_EP7.mp4"],
  ["jj5ungzgrlfr", "2kmh12mz8tz79np", "S.O.Z_EP8_FINAL.mp4"],
  ["jzzsez3u4iyl", "f4q82r64ie2ln1b", "S02E08Final.mp4"]
];
const desc = "Family members are strained past the breaking point by a post-apocalyptic world as they join other survivors seeking the cure for the Miasma, a fog that drives its victims insane.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${120173 + i}",\n    title: "S.O.Z. SOLDADOS O ZOMBIES S1EP${n}",\n    type: "Series",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/SOZ.jpeg",\n    description: "${desc}",\n    year: 2021,\n    interpreter: "NKUBA PORTER",\n    genre: ["Horror", "Drama", "Thriller"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/${e[2]}/file"\n  },\n`;
});
s = s.replace(/\n\);\s*$/, '\n' + entries + ');\n');
fs.writeFileSync('newmovies.js', s);
console.log('added', eps.length);
