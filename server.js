import http from 'http';
const PORT = process.env.PORT;

const server = http.createServer((req, res) => {
    // res.writeHead(500, {'Content-Type': 'text/html'})
    // res.end('<h1>Hello world</h1>')

    // console.log(req.url)
    // console.log(req.method)
    if(req.url === '/'){
        res.writeHead(200, {'Content-Type': 'text/html'})
        res.end('<h1>Home Page</h1>')
    }
    else if(req.url === '/about'){
        res.writeHead(200, {'Content-Type': 'text/html'})
        res.end('<h1>About page</h1>')
    } else{
        res.writeHead(404, {'Content-Type': 'text/html'})
        res.end('<h1>Page not found</h1>')
    }
})

server.listen(PORT, ()=> {
    console.log("Server ready on ", PORT)
})