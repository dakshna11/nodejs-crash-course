import { createServer } from 'http';
const PORT = process.env.PORT;

const users = [
    {id: 1, name: "John"},
    {id: 2, name: "Jim"},
    {id: 3, name: "Jones"}
]

const getAllUsers = (req, res) => {
    res.write(JSON.stringify(users));
    res.end();
}

const getUsersById = (req, res) => {
    const id = req.url.split('/')[3]
    const user = users.find((user) => user.id === parseInt(id))
    if(user){
        res.write(JSON.stringify(user));
        res.end();
    } else {
        res.statusCode = 404;
        res.write(JSON.stringify({message: "User not found"}));
        res.end();
    }
}

const createUsers = (req, res) => {
    let body = '';
    req.on('data', (chunk)=> {
        body += chunk.toString();
    });
    req.on('end', ()=> {
        const newUser = JSON.parse(body);
        users.push(newUser);
        res.statusCode = 201;
        res.write(JSON.stringify(newUser));
        res.end();
    })
}

const notFoundHandler = (req, res) => {
    res.statusCode = 404;
    res.write(JSON.stringify({message: "Route not found"}));
    res.end();
}

const server = createServer((req, res) => {
    const isGetMethod = req.method === 'GET';
    res.setHeader('Content-Type', 'application/json');
    if(req.url === '/api/users' && isGetMethod){
        getAllUsers(req, res);
    }
    else if(req.url.match(/\/api\/users\/([0-9]+)/) && isGetMethod){
        getUsersById(req, res);
    }
    else if(req.url === '/api/users' && req.method === 'POST'){
        createUsers(req, res);
    }
    else{
        notFoundHandler(req, res);
    }
});

server.listen(PORT, ()=> {
    console.log("Server ready on ", PORT)
})