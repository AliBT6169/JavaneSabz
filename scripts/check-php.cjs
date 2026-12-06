const fs = require('node:fs');
const {spawnSync} = require('node:child_process');
function walk(dir) { return fs.readdirSync(dir, {withFileTypes: true}).flatMap(x => x.isDirectory() ? walk(`${dir}/${x.name}`) : [`${dir}/${x.name}`]); }
let failed = false, count = 0;
for (const file of ['app', 'bootstrap', 'config', 'database', 'routes', 'tests'].flatMap(walk).filter(f => f.endsWith('.php') && !f.startsWith('bootstrap/cache/'))) {
    const result = spawnSync('php', ['-l', file], {encoding: 'utf8'});
    if (result.status !== 0) { process.stderr.write(result.stdout + result.stderr); failed = true; }
    count++;
}
console.log(`PHP syntax: ${count} files checked`);
process.exitCode = failed ? 1 : 0;
