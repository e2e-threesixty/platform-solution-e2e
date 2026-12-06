const http = require('node:http');
http.createServer((req, res) => { res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({solution:'e2e-legacy-workspace-1206', workspace:process.cwd(), ready:true})); }).listen(8080, '0.0.0.0', () => console.log('Workspace dev process ready on 8080'));
