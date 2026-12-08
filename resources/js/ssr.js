import {createServer} from 'node:http';
import {createInertiaApp} from '@inertiajs/vue3';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {route, ZiggyVue} from '../../vendor/tightenco/ziggy';
import {createPageStore, resolve, title} from './inertia.js';

let ziggy;
// Inertia 2.0 keeps page and head state at module scope. Render one page at a time.
let pendingRender = Promise.resolve();
globalThis.route = (name, params, absolute) => route(name, params, absolute, ziggy);

function render(page) {
    const result = pendingRender.then(async () => {
        ziggy = {...page.props.ziggy, location: new URL(page.props.ziggy.location)};
        try {
            return await createInertiaApp({
                page,
                resolve,
                title,
                render: renderToString,
                setup: ({App, props, plugin}) => createSSRApp({render: () => h(App, props)})
                    .use(plugin)
                    .use(ZiggyVue, ziggy)
                    .use(createPageStore(page)),
            });
        } finally {
            ziggy = undefined;
        }
    });
    pendingRender = result.catch(() => {});
    return result;
}

// The server helper in the installed Inertia release cannot bind to a specific host.
const server = createServer(async (request, response) => {
    try {
        if (request.method === 'GET' && request.url === '/shutdown') {
            request.socket.destroy();
            server.close();
        } else if (request.method === 'GET' && request.url === '/health') {
            response.writeHead(200, {'Content-Type': 'application/json'}).end('{"status":"OK"}');
        } else if (request.method === 'POST' && request.url === '/render') {
            const chunks = [];
            for await (const chunk of request) chunks.push(chunk);
            const page = JSON.parse(Buffer.concat(chunks).toString('utf8'));
            const result = await render(page);
            response.writeHead(200, {'Content-Type': 'application/json'}).end(JSON.stringify(result));
        } else {
            response.writeHead(404).end();
        }
    } catch (error) {
        console.error('Inertia SSR render failed:', error.name, error.stack?.split('\n').slice(1).join('\n'));
        response.writeHead(500).end();
    }
});

server.listen(13714, '127.0.0.1', () => console.log('Inertia SSR listening on 127.0.0.1:13714'));
