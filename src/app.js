const http = require('http');

function createServer() {
    return http.createServer((req, res) => {
        res.setHeader('Content-Type', 'application/json');

        if (req.url === '/') {
            res.writeHead(200);
            res.end(JSON.stringify({
                message: 'Welcome to End-to-End DevSecOps!',
                status: 'Application Running'
            }));
        } else if (req.url === '/health') {
            res.writeHead(200);
            res.end(JSON.stringify({
                status: 'UP'
            }));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({
                error: 'Not Found'
            }));
        }
    });
}

if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    createServer().listen(PORT, '0.0.0.0', () => {
        console.log(`Application running on port ${PORT}`);
    });
}

module.exports = { createServer };
