const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://hgcloud.to/1fj7d86277le","jwqeex6rmckhzol/Ad_The_Bible_Continues_Ep1_Hd_Mp4.mp4"],
  ["https://hgcloud.to/ixzlilzryndq","ibho2lrscjbqxbw/Ad_The_Bible_Continues_Ep2_Hd_Mp4.mp4"],
  ["https://hgcloud.to/ik992gnl80oj","9tbhnyfxxxo1l5l/Ad_The_Bible_Continues_Ep3_Hd_Mp4.mp4"],
  ["https://hgcloud.to/pszmum7w9len","4dl2hi2k3bxeloe/Ad_The_Bible_Continues_Ep4_Hd_Mp4.mp4"],
  ["https://hgcloud.to/sq58rvsbpa1p","4ry6y0ndxas6vlb/Ad_The_Bible_Continues_Ep5_Hd_Mp4.mp4"],
  ["https://vsembed.com/rkzbn","5iehtt25fmcyuic/Ad+The+Bible+Continues+Ep6+Hd+Mp4.mp4"],
  ["https://vsembed.com/55uld","3xqxxih6xlrufmf/Ad+The+Bible+Continues+Ep7+Hd+Mp4.mp4"],
  ["https://vsembed.com/dz7q7","xr92ehhgrqxtxb2/Ad+The+Bible+Continues+Ep8+Hd+Mp4.mp4"],
  ["https://vsembed.com/d3ab7","vy1gufbdhc35u5p/Ad+The+Bible+Continues+Ep9+Hd+Mp4.mp4"],
  ["https://vsembed.com/zif1h","h1g20he7qfzl0sj/Ad+The+Bible+Continues+Ep10+Hd+Mp4.mp4"],
  ["https://vsembed.com/apzem","3x89rsybqsz595u/Ad+The+Bible+Continues+Ep11+Mp4.mp4"],
  ["https://vsembed.com/5zdlg","9i07bm1m060qxri/Ad+The+Bible+Continues+Ep12+Final+Hd+Mp4.mp4"]
];
const desc = "When Jesus is crucified by Pontius Pilate, the unparalleled impact of his death and resurrection on his followers, the Jewish elders and the Romans lays the foundation for a new religion.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11220 + n}",\n    title: "A D THE BIBLE CONTINUES S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/ADBIBLECONTINUES.jpeg",\n    description: "${desc}",\n    year: 2019,\n    interpreter: "MUSSA SAVIMBI",\n    genre: ["Drama", "History"],\n    watchLink: "${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
