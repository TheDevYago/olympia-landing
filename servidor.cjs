// Servidor estático local. Requer apenas o Node.js instalado.
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const root = __dirname;
const port = Number(process.env.PORT || 3000);
const types = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.ico': 'image/x-icon',
    '.ttf': 'font/ttf',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.txt': 'text/plain; charset=utf-8'
};

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error('A variável PORT deve ser uma porta entre 1 e 65535.');
    process.exit(1);
}

const server = http.createServer(async (request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
        response.writeHead(405, { Allow: 'GET, HEAD' });
        response.end('Método não permitido.');
        return;
    }

    let filename;
    try {
        const url = new URL(request.url, 'http://127.0.0.1');
        let pathname = decodeURIComponent(url.pathname);
        if (pathname.endsWith('/')) pathname += 'index.html';
        filename = path.resolve(root, '.' + pathname);
    } catch {
        response.writeHead(400);
        response.end('Endereço inválido.');
        return;
    }

    const relative = path.relative(root, filename);
    const type = types[path.extname(filename).toLowerCase()];
    if (relative.startsWith('..') || path.isAbsolute(relative) || !type ||
        relative.split(path.sep).some(part => part.startsWith('.'))) {
        response.writeHead(404);
        response.end('Arquivo não encontrado.');
        return;
    }

    try {
        const content = await fs.readFile(filename);
        response.writeHead(200, {
            'Content-Type': type,
            'Content-Length': content.length,
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff'
        });
        response.end(request.method === 'HEAD' ? undefined : content);
    } catch (error) {
        response.writeHead(error.code === 'ENOENT' || error.code === 'EISDIR' ? 404 : 500);
        response.end('Não foi possível abrir este arquivo.');
    }
});

server.on('error', error => {
    if (error.code === 'EADDRINUSE') {
        console.error(`A porta ${port} está em uso. Encerre o outro servidor e tente novamente.`);
    } else {
        console.error('Não foi possível iniciar o servidor:', error.message);
    }
    process.exitCode = 1;
});

server.listen(port, '127.0.0.1', () => {
    console.log(`\nOlympia disponível em http://127.0.0.1:${port}\n`);
    console.log('Abra esse endereço no navegador. Para encerrar, pressione Ctrl+C.\n');
});
