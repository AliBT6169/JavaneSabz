const http = require('node:http');
const port = Number(process.argv[2]);
let remaining = Number(process.argv[3]);
const idle = setTimeout(() => process.exit(1), 10000);
const server = http.createServer((request, response) => {
    let text = '';
    request.on('data', chunk => { text += chunk; });
    request.on('end', () => {
        response.setHeader('Content-Type', 'application/json');
        const path = request.url;
        const data = text.startsWith('{') ? JSON.parse(text) : Object.fromEntries(new URLSearchParams(text));
        const finish = (body, status = 200) => {
            response.statusCode = status;
            response.end(body);
            if (--remaining === 0) { clearTimeout(idle); server.close(); }
        };
        if (path === '/v1/request' && request.headers['content-type'].startsWith('application/json') && data.merchant === 'local-test' && data.amount === 1340000) finish(JSON.stringify({result: 100, trackId: 98765}));
        else if (path === '/v1/verify') finish('{broken-json');
        else if (path === '/SendSMS' && request.headers['content-type'].startsWith('application/x-www-form-urlencoded') && data.username === 'local-user' && data.text === 'سلام') finish(JSON.stringify({RetStatus: 1, Value: '123456789'}));
        else if (path === '/slow/v1/request') setTimeout(() => finish(JSON.stringify({result: 100, trackId: 98765})), 2000);
        else finish(JSON.stringify({error: 'unsupported test contract'}), 501);
    });
});
server.listen(port, '127.0.0.1');
