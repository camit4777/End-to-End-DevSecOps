const { test } = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../src/app');

test('Application health check should return UP', async () => {
    const server = createServer();

    await new Promise(resolve => server.listen(0, resolve));

    const port = server.address().port;

    try {
        const response = await fetch(`http://127.0.0.1:${port}/health`);
        const data = await response.json();

        assert.strictEqual(response.status, 200);
        assert.strictEqual(data.status, 'UP');
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});

test('Application home page should respond successfully', async () => {
    const server = createServer();

    await new Promise(resolve => server.listen(0, resolve));

    const port = server.address().port;

    try {
        const response = await fetch(`http://127.0.0.1:${port}/`);
        const data = await response.json();

        assert.strictEqual(response.status, 200);
        assert.strictEqual(data.status, 'Application Running');
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});

