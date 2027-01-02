const fs = require('fs');
let s = fs.readFileSync('newmovies.js', 'utf8');
const eps = [
  ["vsembed.com", "j9yz8", "tuamnaal3spejp7", "Hong_Gil_Dong_The_Hero_S01e01_Hd.mp4"],
  ["vsembed.com", "5p3pi", "cljb9y9mmh4e7ad", "Hong_Gil_Dong_The_Hero_S01e02_Hd.mp4"],
  ["vsembed.com", "uhjcd", "ybkoo23qr3ofu7f", "Hong+Gil+Dong+The+Hero+S01e03+Hd.mp4"],
  ["vsembed.com", "rfxsf", "7bnmpd9cme2k79d", "Hong+Gil+Dong+The+Hero+S01e04+Hd.mp4"],
  ["vsembed.com", "6zs03", "ma4rmc0oz90x42b", "Hong+Gil+Dong+The+Hero+S01e05+Hd.mp4"],
  ["vsembed.com", "i7cd8", "y4pnr4hsdd8afg7", "Hong+Gil+Dong+The+Hero+S01e06+Hd.mp4"],
  ["hgcloud.to", "54tfnapol42k", "z5yrf63lu78zvq6", "Hong_Gil_Dong_The_Hero_S01e07_Hd.mp4"],
  ["hgcloud.to", "3lpzralj5sux", "fx1w5oyhj7k878u", "Hong_Gil_Dong_The_Hero_S01e08_Hd.mp4"],
  ["hgcloud.to", "3pftx80ykk20", "z8b4l7o7ikfv3on", "Hong_Gil_Dong_The_Hero_S01e09_Hd.mp4"],
  ["vsembed.com", "2y4gm", "ony3rk9t02ksgcb", "Hong+Gil+Dong+The+Hero+S01e010+Hd.mp4"],
  ["vsembed.com", "e5otr", "8zgted5fzroj5w1", "Hong+Gil+Dong+The+Hero+S01e011+Hd.mp4"],
  ["vsembed.com", "hnmg9", "r7asi9e4i59p1h9", "Hong+Gil+Dong+The+Hero+S01e012+Hd.mp4"],
  ["vsembed.com", "42r6j", "yz17wlwpdd7sy1u", "Hong+Gil+Dong+The+Hero+S01e013+Hd.mp4"],
  ["vsembed.com", "sv6te", "n1otq4wlczv8sag", "Hong_Gil_Dong_The_Hero_S01e014_Hd.mp4"],
  ["vsembed.com", "wwnic", "w0hbfymogty6d96", "Hong_Gil_Dong_The_Hero_S01e015_Hd.mp4"],
  ["vsembed.com", "lp357", "ks99rhw6jmgr3z1", "Hong_Gil_Dong_The_Hero_S01e016_Hd.mp4"],
  ["vsembed.com", "z9yex", "l08y4yb64re11y8", "Hong+Gil+Dong+The+Hero+S01e017+Hd.mp4"]
];
const desc = "Hong Gil-dong (also known as Hong Gil-dong, the Hero) is a 24-episode 2008 South Korean historical comedy-drama that aired on KBS2. Loosely adapted from the classic Joseon-era novel about a Robin Hood-style outcast, the series blends action, romance, and modern comedic touches.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${120127 + i}",\n    title: "HONG GIL DONG THE HERO S1EP${n}",\n    type: "Series",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/HONGGILDONG.jpeg",\n    description: "${desc}",\n    year: 2008,\n    interpreter: "JUNIOR GITI",\n    genre: ["Drama", "Comedy", "Action", "Romance"],\n    watchLink: "https://${e[0]}/${e[1]}",\n    downloadLink: "https://www.mediafire.com/file/${e[2]}/${e[3]}/file"\n  },\n`;
});
s = s.replace(/\n\);\s*$/, '\n' + entries + ');\n');
fs.writeFileSync('newmovies.js', s);
console.log('added', eps.length);
