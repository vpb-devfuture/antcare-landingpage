const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

const searchDirs = ['src', 'scripts', 'public'];
const searchPatterns = [
  /390[.,]000/i,
  /390k/i,
  /390\.000đ/i,
  /390,000\s*VND/i,
  /390\s*VND/i,
  /390000/i
];

const results = [];

function scanDir(dir) {
  const fullPath = path.join(rootDir, dir);
  if (!fs.existsSync(fullPath)) return;
  const entries = fs.readdirSync(fullPath, { withFileTypes: true });
  for (const entry of entries) {
    const entryPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== '.git' && entry.name !== 'dist') {
        scanDir(entryPath);
      }
    } else {
      if (/\.(jsx?|tsx?|json|html|css|md)$/i.test(entry.name)) {
        const content = fs.readFileSync(path.join(rootDir, entryPath), 'utf8');
        searchPatterns.forEach(pattern => {
          if (pattern.test(content)) {
            // Find matches and line numbers
            const lines = content.split('\n');
            lines.forEach((line, idx) => {
              if (pattern.test(line)) {
                results.push({
                  file: entryPath,
                  lineNum: idx + 1,
                  line: line.trim()
                });
              }
            });
          }
        });
      }
    }
  }
}

searchDirs.forEach(scanDir);

console.log(`Found ${results.length} occurrences:`);
const byFile = {};
results.forEach(r => {
  byFile[r.file] = (byFile[r.file] || 0) + 1;
});
for (const [f, count] of Object.entries(byFile)) {
  console.log(`${f}: ${count} occurrences`);
}

// Print detailed lines (unique)
const seen = new Set();
results.forEach(r => {
  const key = `${r.file}:${r.lineNum}`;
  if (!seen.has(key)) {
    seen.add(key);
    console.log(`\n[${r.file}:${r.lineNum}] ${r.line}`);
  }
});
