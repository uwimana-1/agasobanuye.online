const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["ft58em8ys08a","20lxb73jkllqmrm/S02E01.mp4"],
  ["luxxbwnygq1w","uo2rh27o2kexki9/S02E02.mp4"],
  ["xf9xuy0yrt24","1cfkhxvgc63aqjc/S02E03.mp4"],
  ["h3jv9t2xwn6n","0fes9unlc10gx0d/S02E04.mp4"],
  ["zvuocsc4b06h","rafce342epl8dsa/S02E05.mp4"],
  ["42udc0tjcc79","qpxehg0ihu8midt/S02E06.mp4"],
  ["1v7g0hnumjfj","nfjk81b1286fyxf/S02E07.mp4"],
  ["0sua529us9cq","f4q82r64ie2ln1b/S02E08Final.mp4"]
];
const desc = "Following a soldier called Joe as she attempts to balance her personal and professional lives while being the tip of the CIA's spear in the war on terror.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11090 + n}",\n    title: "LIONESS SEASON 2 S2EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/LIONESSSEASON2.jpeg",\n    description: "${desc}",\n    year: 2025,\n    interpreter: "SKOV",\n    genre: ["Action", "Thriller", "Drama"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
