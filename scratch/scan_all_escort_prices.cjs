const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const searchDirs = ['src', 'scripts', 'public'];
const patterns = [
  /490[.,]000|490k|490000/i,
  /690[.,]000|690k|690000/i,
  /790[.,]000|790k|790000/i,
  /550[.,]000|750[.,]000|950[.,]000|450[.,]000/i
];

const results = {};

function scan(dir) {
  const full = path.join(rootDir, dir);
  if (!fs.existsSync(full)) return;
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!['node_modules', '.git', 'dist'].includes(entry.name)) scan(rel);
    } else if (/\.(jsx?|tsx?|json|html|css)$/i.test(entry.name)) {
      const content = fs.readFileSync(path.join(rootDir, rel), 'utf8');
      const lines = content.split('\n');
      lines.forEach((line, idx) => {
        if (patterns.some(p => p.test(line))) {
          if (!results[rel]) results[rel] = [];
          results[rel].push({ line: idx + 1, text: line.trim().slice(0, 180) });
        }
      });
    }
  }
}

searchDirs.forEach(scan);

for (const [file, items] of Object.entries(results)) {
  console.log(`\n=== ${file} (${items.length} lines) ===`);
  items.slice(0, 20).forEach(it => console.log(`  L${it.line}: ${it.text}`));
  if (items.length > 20) console.log(`  ... and ${items.length - 20} more`);
}
