/* Regenerate read-only source references: node docs/tools/generate-reference.cjs */
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const root = path.resolve(__dirname, '../..');
const target = path.join(root, 'docs/reference');
const walk = d => fs.readdirSync(path.join(root, d), {withFileTypes: true})
    .flatMap(e => e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]).sort();
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const link = f => `[${f}](../../${f})`;
const cell = s => String(s ?? '').replace(/\|/g, '&#124;').replace(/\r?\n/g, ' ');
const table = (heads, rows) => `| ${heads.join(' | ')} |\n| ${heads.map(() => '---').join(' | ')} |\n${rows.map(r => `| ${r.map(cell).join(' | ')} |`).join('\n')}\n`;
const header = title => `# ${title}\n\nاین مرجع از سورس محلی تولید شده است؛ تفسیر معماری و محدودیت‌ها در [فهرست مستندات](../README.md) آمده است. استخراج ایستای نمادها یک فهرست راهنماست و جای تحلیل AST یا قرارداد اجرایی را نمی‌گیرد.\n\n`;
fs.mkdirSync(target, {recursive: true});
const write = (f, t) => fs.writeFileSync(path.join(target, f), t, 'utf8');

const phpFiles = ['app', 'bootstrap', 'config', 'database', 'routes', 'tests', 'lang']
    .flatMap(walk).filter(f => f.endsWith('.php') && !f.startsWith('bootstrap/cache/'));
const frontend = walk('resources').filter(f => /\.(vue|js|ts|css|php)$/.test(f));
const counts = Object.fromEntries(['app/Models/', 'app/Http/Controllers/', 'app/Http/Requests/', 'app/Http/Resources/', 'app/Services/', 'app/Repositories/', 'app/Interfaces/', 'app/DTOs/', 'database/migrations/', 'database/factories/', 'database/seeders/', 'tests/'].map(prefix => [prefix, phpFiles.filter(f => f.startsWith(prefix)).length]));
const tests = phpFiles.filter(f => f.startsWith('tests/')).flatMap(f => [...read(f).matchAll(/function\s+(test\w+)\s*\(/g)].map(m => [link(f), m[1]]));
write('SOURCE-INVENTORY.md', header('موجودی سورس و نمادها') + table(['گروه', 'تعداد فایل PHP'], Object.entries(counts)) + `\nفایل‌های Vue: ${frontend.filter(f => f.endsWith('.vue')).length}. متدهای تست: ${tests.length}. فایل‌های vendor، node_modules، خروجی SSR/build، لاگ و اطلاعات محیط جزو سورس تألیفی این فهرست نیستند.\n\n` +
    phpFiles.map(f => {
        const t = read(f);
        const cls = t.match(/(?:class|interface)\s+(\w+)/)?.[1] || 'anonymous/config';
        const methods = [...t.matchAll(/(?:public|protected|private)\s+(?:static\s+)?function\s+(\w+)\s*\(([^)]*)\)/g)].map(m => `${m[1]}(${m[2].replace(/\s+/g, ' ')})`);
        return `## ${f}\n\n${link(f)} — ${cls}\n\n${methods.length ? methods.map(m => `- \`${m}\``).join('\n') : 'فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.'}\n`;
    }).join('\n') + '\n## فهرست تست‌ها\n\n' + table(['فایل', 'متد'], tests));

write('DATABASE-SCHEMA.md', header('اسکیما و قیود تعریف‌شده در migrationها') + 'این سند وضعیت تعریف‌شده در migrationهاست؛ اجرای migration روی دیتابیس واقعی یا تطبیق اسکیما با سرور انجام نشده است.\n\n' +
    phpFiles.filter(f => f.startsWith('database/migrations/')).map(f => {
        const lines = read(f).split(/\r?\n/).map(x => x.trim()).filter(x => /Schema::create|\$table->|Schema::drop/.test(x));
        return `## ${path.basename(f)}\n\n${link(f)}\n\n\`\`\`php\n${lines.join('\n')}\n\`\`\`\n`;
    }).join('\n'));

write('FRONTEND-MAP.md', header('نقشه فایل‌های رابط کاربری') + 'نام routeها و importها به‌صورت ایستا استخراج شده؛ وجود یک فایل یا import اثبات کامل بودن فیچر نیست.\n\n' +
    frontend.map(f => {
        const t = read(f);
        const imports = [...t.matchAll(/(?:from\s+|import\s*)['"]([^'"]+)['"]/g)].map(m => m[1]);
        const routes = [...t.matchAll(/route\(\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
        const flags = [t.includes('v-html') && 'v-html', /lang=["']ts/.test(t) && 'TypeScript in SFC', /persist:\s*true/.test(t) && 'persisted store'];
        return `## ${f}\n\n${link(f)}\n\n- Imports: ${[...new Set(imports)].map(x => `\`${x}\``).join(', ') || '—'}\n- Named routes: ${[...new Set(routes)].map(x => `\`${x}\``).join(', ') || '—'}\n- نشانه‌ها: ${flags.filter(Boolean).join(', ') || '—'}\n`;
    }).join('\n'));

write('VALIDATION-RULES.md', header('قواعد FormRequest') + 'authorize=true در این Requestها جای کنترل مالکیت یا نقش را نمی‌گیرد؛ middleware و Controller نیز باید بررسی شوند. اعتبارسنجی‌های inline در Controllerها در فهرست نمادها قابل پیگیری‌اند.\n\n' +
    phpFiles.filter(f => f.startsWith('app/Http/Requests/')).map(f => {
        const t = read(f), start = t.indexOf('public function rules(');
        return `## ${path.basename(f)}\n\n${link(f)}\n\n\`\`\`php\n${t.slice(start).replace(/\s*}\s*$/, '').trim()}\n\`\`\`\n`;
    }).join('\n'));

const composer = JSON.parse(read('composer.json')), cl = JSON.parse(read('composer.lock'));
const npm = JSON.parse(read('package.json')), nl = JSON.parse(read('package-lock.json'));
const locked = new Map([...cl.packages, ...cl['packages-dev']].map(x => [x.name, x.version]));
write('DEPENDENCIES.md', header('وابستگی‌های مستقیم و نسخه‌های قفل‌شده') + 'نسخه نصب‌شده سرور production از این فایل‌ها قابل اثبات نیست. این فهرست ممیزی آسیب‌پذیری یا مجوزهای وابستگی‌های گذرا نیست.\n\n' +
    Object.entries({'Composer runtime': composer.require, 'Composer development': composer['require-dev'], 'NPM dependencies': npm.dependencies, 'NPM devDependencies': npm.devDependencies}).map(([group, deps]) => `## ${group}\n\n` + table(['بسته', 'محدوده', 'نسخه lock'], Object.entries(deps).map(([name, version]) => [name, version, group.startsWith('Composer') ? locked.get(name) || 'platform requirement' : nl.packages[`node_modules/${name}`]?.version || '—']))).join('\n'));

// Boot using isolated cache paths and no database/network operations. Remove only our generated caches.
const keys = ['APP_CONFIG_CACHE', 'APP_ROUTES_CACHE', 'APP_SERVICES_CACHE', 'APP_PACKAGES_CACHE'];
const token = `${process.pid}-${Date.now()}`;
const caches = Object.fromEntries(keys.map(k => [k, `storage/framework/docs-reference-${token}-${k}.php`]));
const php = `require 'vendor/autoload.php'; $settings=json_decode('${JSON.stringify(caches)}',true); foreach($settings as $k=>$v){$_SERVER[$k]=$v;$_ENV[$k]=$v;putenv($k.'='.$v);} $app=require 'bootstrap/app.php'; $app->make(Illuminate\\Contracts\\Console\\Kernel::class)->bootstrap(); $rows=[]; foreach($app['router']->getRoutes() as $r){$rows[]=['methods'=>implode('|',$r->methods()),'uri'=>$r->uri(),'name'=>$r->getName(),'action'=>$r->getActionName(),'middleware'=>implode(', ',$r->gatherMiddleware())];} echo json_encode($rows, JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);`;
try {
    const result = cp.spawnSync('php', ['-r', php], {cwd: root, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024});
    if (result.status !== 0) throw new Error(result.stderr || result.stdout);
    const rows = JSON.parse(result.stdout);
    write('ROUTES.md', header('مسیرهای ثبت‌شده از سورس بدون route cache') + `تعداد مسیرها: ${rows.length}. این مرجع با bootstrap محلی و مسیر cache مجزا تولید شده؛ هیچ endpoint کسب‌وکار فراخوانی نشده است. ستون middleware نام middlewareهای route را نشان می‌دهد، نه همه مراحل داخلی گروه web.\n\n` + table(['Method', 'URI', 'Name', 'Action', 'Middleware'], rows.map(r => [r.methods, `\`${r.uri}\``, r.name, r.action, r.middleware])));
    console.log(JSON.stringify({counts, vue: frontend.filter(f => f.endsWith('.vue')).length, tests: tests.length, routes: rows.length, phpFiles: phpFiles.length}));
} finally {
    for (const f of Object.values(caches)) if (fs.existsSync(path.join(root, f))) fs.unlinkSync(path.join(root, f));
}
