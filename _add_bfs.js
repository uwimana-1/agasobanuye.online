const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = [
  ["https://hgcloud.to/gmuwn186wrhh","3fz2b3jblql024r/Between+Father+and+Son+Ep1.mp4"],
  ["https://hgcloud.to/96j9q4csmi3n","shpjiiu362iu9ls/Between+Father+and+Son+Ep2.mp4"],
  ["https://hgcloud.to/l5ucqd8ywvbx","fp5gdkfc23ad6b8/Between+Father+and+Son++Ep3.mp4"],
  ["https://oshakurfilms.strp2p.com/#3p6c9f","64lyyma5z5l45mz/Between_Father_and_Son_Ep4.mp4"],
  ["https://oshakurfilms.strp2p.com/#jv35je","233d5zny4kxheu5/Between_Father_and_Son_Ep5.mp4"],
  ["https://hgcloud.to/mygbookindqv","xbhw2qug37rsjj1/Between_Father_and_Son_Ep6.mp4"],
  ["https://hgcloud.to/r7vpkx9bf75k","jszqgwbyyi84rsu/Between_Father_and_Son_Ep7.mp4"],
  ["https://hgcloud.to/qai2uq4wybqg","01w7dajldtie2px/Between_Father_and_Son_Ep8.mp4"],
  ["https://oshakurfilms.strp2p.com/#5oc3r6","hdfpr5oy087z30y/Between_Father_and_Son_Ep9.mp4"]
];
const desc = "In just a few suspenseful minutes, a lawyer's world tilts as her visit to her fiancé's family estate ignites an irresistible bond with her future stepson.";
let entries = '';
eps.forEach((e, i) => {
  const n = i + 1;
  entries += `  {\n    id: "${11250 + n}",\n    title: "BETWEEN FATHER AND SON S1EP${n}",\n    type: "SERIES",\n    isFeatured: true,\n    isPopular: true,\n    poster: "images/BETWEENFATHERANDSON.jpeg",\n    description: "${desc}",\n    year: 2026,\n    interpreter: "DYLAN",\n    genre: ["Drama", "Romance"],\n    watchLink: "${e[0]}",\n    downloadLink: "https://www.mediafire.com/file/${e[1]}/file"\n  },\n`;
});
s = s.replace(/\n  \];\s*$/, '\n' + entries + '\n  ];\n');
fs.writeFileSync('movies.js', s);
console.log('added', eps.length);
