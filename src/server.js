const http = require('node:http');
const routes = require('./routes');
const error = require('./error')


const controller = {
    
}

const routes = []

http.createServer(function(request, response) {
    const route = routes.find(function(route){
        return request.url === route.endpoint
    });

    if(route) {
        route.handler(response);
    }


}).listen(3000);

