const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["99do0k0mu3np","rx7531rhcuvza9q/THE_PRISOBER_EP1.mp4"],
  ["f4vs8jxn0c0y","3qy2wljk8j3xwm5/Watch_Prisoner_Ep2_%25282026%2529.mp4"],
  ["rg6fbwhbv7zz","sw6d8g34zt7zp5t/Watch_Prisoner_Ep3_%25282026%2529.mp4"],
  ["mswwybnh6x3q","jyqyfvynpeusl1h/Watch_Prisoner_Ep4_%25282026%2529.mp4"],
  ["urm03ly8z0wn","iibkadkhz0b3flk/Watch_Prisoner_Ep5_%25282026%2529.mp4"],
  ["6g9th4v95lnl","4pb161afzfglt38/Prisoner_Ep6_Final_%25282026%2529.mp4"]
];
const desc = "Prison transport officer Amber is tasked with escorting a trained killer and high-value inmate to court to testify against his elite crime syndicate. When the convoy is ambushed, she shackles herself to him, and they are forced to go on the run.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${10800 + n}",\n    title: "PRISONER S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/PRISONER.jpeg",\n    description: "${desc}",\n    year: 2026,\n    interpreter: "SANKARA",\n    genre: ["Action", "Thriller"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
