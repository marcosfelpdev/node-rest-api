// const http = require('node:http');

// const messageResponse = {
//     message: "Hello Client!"
// }

// const messageResponseJSON = JSON.stringify(messageResponse)


// http.createServer(function(request, response) {
//     response.writeHead(200, {'content-type': 'application/json; charset=utf-8'})
//     response.end(messageResponseJSON);   
// }).listen(3000);


const http = require('node:http');

http.createServer(function(request, response) {
    response.writeHead(200, {'content-type': 'application/json; charset=utf-8'})
    response.end(JSON.stringify({message: 'Hello Client'}));   
}).listen(3000);
