const http = require('node:http');

http.createServer(function() {
    console.log('the serrver was called.')
}).listen(3000);