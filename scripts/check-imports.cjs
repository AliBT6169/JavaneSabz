const fs = require('node:fs');
const path = require('node:path');
const root = process.cwd();
function walk(dir) { return fs.readdirSync(dir, {withFileTypes: true}).flatMap(x => x.isDirectory() ? walk(`${dir}/${x.name}`) : [`${dir}/${x.name}`]); }
const files = walk('resources');
const exact = new Set(files.map(x => path.resolve(x).replaceAll('\\', '/')));
const lower = new Map([...exact].map(x => [x.toLowerCase(), x]));
let failed = false;
for (const file of files.filter(x => /\.(vue|js|ts)$/.test(x))) {
    const text = fs.readFileSync(file, 'utf8');
    for (const match of text.matchAll(/(?:from\s+|import\s*\(\s*|import\s+)['"]([^'"]+)['"]/g)) {
        const name = match[1];
        if (!name.startsWith('@/') && !name.startsWith('.')) continue;
        const base = path.resolve(name.startsWith('@/') ? 'resources/js' : path.dirname(file), name.startsWith('@/') ? name.slice(2) : name).replaceAll('\\', '/');
        if (!base.startsWith(path.resolve('resources').replaceAll('\\', '/') + '/')) continue;
        const candidates = [base, ...['.js', '.ts', '.vue', '/index.js'].map(x => base + x)];
        if (candidates.some(x => exact.has(x))) continue;
        const actual = candidates.map(x => lower.get(x.toLowerCase())).find(Boolean);
        console.error(`${file}: ${name} → ${actual ? `case mismatch (${path.relative(root, actual)})` : 'missing import'}`);
        failed = true;
    }
}
process.exitCode = failed ? 1 : 0;
