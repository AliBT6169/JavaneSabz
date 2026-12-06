const fs = require('node:fs');
const path = require('node:path');
const {parse, compileScript, compileTemplate} = require('@vue/compiler-sfc');
function walk(dir) { return fs.readdirSync(dir, {withFileTypes: true}).flatMap(x => x.isDirectory() ? walk(`${dir}/${x.name}`) : [`${dir}/${x.name}`]); }
let failed = false, count = 0;
for (const file of walk('resources/js').filter(f => f.endsWith('.vue'))) {
    const {descriptor, errors} = parse(fs.readFileSync(file, 'utf8'), {filename: file});
    try {
        if (errors.length) throw errors[0];
        if (descriptor.script || descriptor.scriptSetup) compileScript(descriptor, {id: file});
        if (descriptor.template) {
            const result = compileTemplate({id: file, source: descriptor.template.content, filename: file});
            if (result.errors.length) throw result.errors[0];
        }
    } catch (error) { console.error(file, String(error)); failed = true; }
    count++;
}
console.log(`Vue SFC syntax: ${count} components checked (not a TypeScript typecheck)`);
process.exitCode = failed ? 1 : 0;
