const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["2b5k34gms8x2","cewu0hyy6mijeyx/Vis+a+vis-S2E1+Hd.mp4"],
  ["2327i21myjuw","liqwxfgzn9igha3/Vis+a+vis-S2E2+Hd.mp4"],
  ["3yo6lvzigig0","s0almfzq85zz4oi/Vis+a+vis-S2E3+Hd.mp4"],
  ["5bkmgzuy1cda","rchq8m6icma87if/Vis_A_Vis_S02_E_4_Hd.mp4"],
  ["17extcdfyph4","b0h8vyajjm0rk3x/Vis_A_Vis_S02_E_5_Hd.mp4"],
  ["ujl7m9tb28we","00w66jq8yd43slr/Vis_A_Vis_S02_E_6_Hd.mp4"],
  ["xjkivoh20ofk","oah0xbbrof4tcy7/Vis+A+Vis+S02+E+7+A+Hd.mp4"],
  ["u8x2tvegyxdh","gjtpfimbcxyw6md/Vis+A+Vis+S02+E+7+B+Hd.mp4"],
  ["pvdapnf5fe0u","fh39d1698gjw5ag/Vis_A_Vis_S02_E8_Hd.mp4"],
  ["ed73tgqyh6uo","m31yq6vt6sjpoag/Vis_A_Vis_S02_E9_Hd.mp4"],
  ["guc1rzfzsscu","myvfbjap2yqey15/Vis_A_Vis_S02_E10_Hd.mp4"],
  ["c4zbp0mqdobi","112mxjrb8ztdzrd/Vis_A_Vis_S02_E11_Hd.mp4"],
  ["n80r677ohyf8","j2vz8bmsuk2mdrp/Vis_A_Vis_S02_E12_A_Hde.mp4"],
  ["gpub0d4q2kaw","ebt69yzys42rxc1/Vis_A_Vis_S02_E12_B_Hd.mp4"],
  ["g1g66k0vvdhr","k7h9tpeoty2wn8f/Vis_A_Vis_S02_E13_Hd.mp4"]
];
const desc = "Macarena's life goes for a toss when she is convicted to go to prison. She is fragile and innocent and struggles to survive and co-exist with the inmates who are both unwelcoming and revengeful.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11288 + n}",\n    title: "VIS A VIS SEASON 2 S2EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/VISAVISSEASON2.jpeg",\n    description: "${desc}",\n    year: 2016,\n    interpreter: "ROCKY KIMOMO",\n    genre: ["Drama", "Thriller"],\n    watchLink: "https://hgcloud.to/${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
