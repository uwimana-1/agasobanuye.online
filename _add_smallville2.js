const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://hgcloud.to/70zqgq9nbnms","https://www.mediafire.com/file/7g19rjwc567crji/Small+Ville+S2+Ep1+Moses.mp4/file"],
  ["https://hgcloud.to/duktqwz6r44v","https://www.mediafire.com/file/80yvk10dj5s310a/Small_Ville_S2_Ep2_Hd.mp4/file"],
  ["https://hgcloud.to/eeo3s61ti626","https://www.mediafire.com/file/lpitcugt8b6j1rc/Small_Ville_S2_Ep3.mp4/file"],
  ["https://hgcloud.to/bi2do588loo4","https://www.mediafire.com/file/on3dq31zcu2mm51/Small_Ville_S2_Ep4.mp4/file"],
  ["https://hgcloud.to/0l8ter03ieaz","https://www.mediafire.com/file/rqqb5qjuufhjlsf/Smallville+S2+Ep5+Hd.mp4/file"],
  ["https://hgcloud.to/2lxwccdtz5mg","https://www.mediafire.com/file/a7bslda4xvlfb6s/Smallville+S2+Ep6+.mp4/file"],
  ["https://hgcloud.to/l5g093kxpzfy","https://www.mediafire.com/file/i74lk0a1fk4ctx8/Smallville+S2+Ep7.mp4/file"],
  ["https://hgcloud.to/1mdkryl3uo5l","https://www.mediafire.com/file/mcvq4ysvyv3p1b0/Smallville+S2+Ep8.mp4/file"],
  ["","https://www.mediafire.com/file/xp7b8csoune4g54/Smallville+S02E09+.mp4/file"],
  ["","https://www.mediafire.com/file/av63s8xyqgpyalp/Smallville+S02E10.mp4/file"],
  ["","https://www.mediafire.com/file/wes5ifv0mx3ecea/Smallville+S02E11.mp4/file"],
  ["","https://www.mediafire.com/file/7gjn3odvmhnu0gz/Smallville+S02E12.mp4/file"],
  ["https://hgcloud.to/ns8v61qq2zi3","https://www.mediafire.com/file/q194p22nj5tau6t/Smallville_S02_E13.mp4/file"],
  ["https://hgcloud.to/02zcrdublkqo","https://www.mediafire.com/file/n9b7rntt71qh30v/Smallville_S02E14.mp4/file"],
  ["https://hgcloud.to/tg1gcqelcimm","https://www.mediafire.com/file/vmyrhkd72oa1tec/Smallville_S02E15.mp4/file"],
  ["https://hgcloud.to/v69rzce30p7p","https://www.mediafire.com/file/uksbwpd9lohkgpf/Smallville_S02E16.mp4/file"],
  ["https://hgcloud.to/4idl6yk9gd4i","https://www.mediafire.com/file/cirs3roh0qiun1p/Smallville.S02E17.mp4/file"],
  ["https://hgcloud.to/wyb5vxw7kpw6","https://www.mediafire.com/file/miprzkif0fmyrh7/Smallville_S02E18.mp4/file"],
  ["https://hgcloud.to/m9hx8p52u8ch","https://www.mediafire.com/file/zhy90eq3y79neg3/Smallville.S02E19%255D.mp4/file"],
  ["https://hgcloud.to/2nwpi8m2rpfo","https://www.mediafire.com/file/gz4xe4zo122i31o/Smallville_S02E20.mp4/file"],
  ["https://hgcloud.to/m50ym3e8sfzb","https://www.mediafire.com/file/6du8h7u24mmbxxq/Smallville.S02E21.mp4/file"],
  ["https://hgcloud.to/pjp27xgsbjkc","https://www.mediafire.com/file/n5pc4kcw9b4ccmj/Smallville.S02E22%255D.mp4/file"],
  ["https://hgcloud.to/biz960c7nt7d","https://www.mediafire.com/file/i2mxtxk0u1068np/Smallville_S02E23.mp4/file"]
];
const desc = "Clark, the adopted son of Martha and Jonathan Kent, is blessed with supernatural powers. He hides his powers from everyone and makes it his duty to protect teenagers from evil forces.";
const ids = (s.match(/id: "\d+"/g) || []).map(x => +x.match(/\d+/)[0]);
const base = Math.max(...ids);
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${base + n}",\n    title: "SMALLVILLE SEASON 2 S2EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/SMALLVILLESEASON2.jpeg",\n    description: "${desc}",\n    year: 2002,\n    interpreter: "MOSES",\n    genre: ["Action", "Drama", "Sci-Fi"],\n    watchLink: "${e[0]}",\n    downloadLink: "${e[1]}"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
