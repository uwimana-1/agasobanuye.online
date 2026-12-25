const fs = require('fs');
let s = fs.readFileSync('movies.js', 'utf8');
const eps = JSON.parse(process.argv[2]);
const desc = "Spencer James is a rising football player who makes the shift to an affluent Beverly Hills school on his coach's advice. He struggles to find his footing as the new team is threatened by his arrival.";
let links = 0, descs = 0;
s = s.replace(/\{[^{}]*title:"ALL AMERICAN S1EP(\d+)[^"]*"[^{}]*\}/g, (b, n) => {
  b = b.replace(/description: "[^"]*"/, `description: "${desc}"`); descs++;
  const e = eps[+n - 1];
  if (!e) return b;
  links++;
  return b.replace(/watchLink: "[^"]*"/, `watchLink: "${e[0]}"`)
          .replace(/downloadLink: "[^"]*"/, `downloadLink: "${e[1]}"`);
});
fs.writeFileSync('movies.js', s);
console.log('links replaced', links, 'descriptions fixed', descs);
