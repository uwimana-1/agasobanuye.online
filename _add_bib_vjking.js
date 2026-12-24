const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["su07zz1zx87z","spd09olx6eaj1ci/BEAUTY+IN+BLACK+S03+E01.mp4"],
  ["rtcp7blq1okz","8da8e2jz07oamqn/BEAUTY+IN+BLACK+S03+E02.mp4"],
  ["qhb8v3toi7mp","qgq2r3v7y9zhuk1/BEAUTY_IN_BLACK_S03_E03.mp4"],
  ["a9fyinuybv4z","mm2tqbj2mvnejvb/Beauty+In+Black+S03+E04.mp4"],
  ["wlzd9co25i4b","kpt3sezkkrz6kz7/BEAUTY_IN_BLACK_S03_E05.mp4"],
  ["xzq8vutremgx","rhw6w2b7uvq9sne/BEAUTY_IN_BLACK_S03_E06.mp4"],
  ["g4r7io1n2op3","m5nf2hw64bncwzo/Beauty_In_Black_S03_E07_KING_FILMS_STUDIO.mp4"],
  ["aw1338h1bjpa","c9p1v116ymjhtbz/Beauty_In_Black_S03_E08_FINAL_KING_FILMS_STUDIO.mp4"]
];
const desc = "A stripper's fate takes a turn when she crosses paths with the wealthy, dysfunctional family behind a cosmetics dynasty and a devious trafficking scheme.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11303 + n}",\n    title: "BEAUTY IN BLACK SEASON 3 VJ KING S3EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/BEAUTYINBLACKSEASON3.jpeg",\n    description: "${desc}",\n    year: 2025,\n    interpreter: "VJ KING",\n    genre: ["Drama", "Thriller"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
