const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://filemoon.org/de/0rpmvZNJmRgZ/file","9qxlplnnsp9p79z/BEAUTY+IN+BLACK+S03+E01___.mp4"],
  ["https://hgcloud.to/wnjyu2ytkcie","jrae1lbbhdhrl87/BEAUTY+IN+BLACK+S03+E02+(1).mp4"],
  ["https://hgcloud.to/fl7gff2yb54e","lsqtxtw2d6e9x7k/BEAUTY_IN_BLACK_S03_E03_%25281%2529.mp4"],
  ["https://hgcloud.to/0pm715owyj7p","qmgeueamdnfo36b/BEAUTY+IN+BLACK+S03+E04+(1).mp4"],
  ["https://hgcloud.to/9vopqjymmfp9","xp8p9z1op25si6b/BEAUTY+IN+BLACK+S03+E05+(1).mp4"],
  ["https://hgcloud.to/lgve2s04uz8v","bux5yeh17pcz2yj/BEAUTY+IN+BLACK+S03+E06.mp4"],
  ["https://hgcloud.to/qxnt8bj91pc5","gnndv3p3mlp6yph/BEAUTY+IN+BLACK+S03E07.mp4"]
];
const desc = "A stripper's fate takes a turn when she crosses paths with the wealthy, dysfunctional family behind a cosmetics dynasty and a devious trafficking scheme.";
let count = 0;
for (let n = 1; n <= 7; n++) {
  const e = eps[n - 1];
  const re = new RegExp('(\{[^{}]*title: "BEAUTY IN BLACK S3E' + n + '"[^{}]*\})', 's');
  const m = s.match(re);
  if (!m) { console.log('MISS ep', n); continue; }
  const idm = m[1].match(/id: "([^"]+)"/);
  const id = idm ? idm[1] : '0';
  const block = `{
    id: "${id}",
    title: "BEAUTY IN BLACK S3E${n}",
    type: "SERIES",
    isFeatured: true,
    isPopular: true,
    poster: "images/BEAUTYINBLACKSEASON3.jpeg",
    description: "${desc}",
    year: 2025,
    interpreter: "ROCKY KIMOMO",
    genre: ["Drama", "Thriller"],
    watchLink: "${e[0]}",
    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"
  }`;
  s = s.replace(re, block);
  count++;
}
// append Ep 8
const e8 = eps.length ? null : null;
const ep8 = ["https://hgcloud.to/1chty97xk8fb","rca8h2n1shwdl4t/BEAUTY+IN+BLACK+S03E08.mp4"];
const entry8 = `  {
    id: "11260",
    title: "BEAUTY IN BLACK S3E8",
    type: "SERIES",
    isFeatured: true,
    isPopular: true,
    poster: "images/BEAUTYINBLACKSEASON3.jpeg",
    description: "${desc}",
    year: 2025,
    interpreter: "ROCKY KIMOMO",
    genre: ["Drama", "Thriller"],
    watchLink: "${ep8[0]}",
    downloadLink: "https://www.mediafire.com/file/${ep8[1]}/file"
  },
`;
s = s.replace(/\n  \];\s*$/, '\n' + entry8 + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('updated', count, '+ ep8 appended');
