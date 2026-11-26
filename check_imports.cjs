const fs = require('fs');
const files = fs.readdirSync('assets').filter(f => f.endsWith('.js'));
const allImportTargets = new Set();

for (const f of files) {
  const code = fs.readFileSync('assets/' + f, 'utf8');
  // Match ES module import statements
  const importRegex = /(?:import|from)\s*['"]([^'"]+)['"]/g;
  let m;
  while ((m = importRegex.exec(code)) !== null) {
    allImportTargets.add({ fromFile: f, target: m[1] });
  }
}

console.log('Total import targets found:');
for (const item of allImportTargets) {
  let targetFile = item.target.replace(/^\.\//, '').replace(/^\/assets\//, '');
  const existsInAssets = fs.existsSync('assets/' + targetFile);
  const existsInPublic = fs.existsSync('public/assets/' + targetFile);
  if (!existsInAssets && !existsInPublic) {
    console.log(`MISSING! In ${item.fromFile} -> target: ${item.target}`);
  } else {
    console.log(`OK: In ${item.fromFile} -> target: ${item.target}`);
  }
}
