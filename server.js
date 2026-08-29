import { WebSocketServer } from "ws";


let clients = [];

const server = new WebSocketServer({
    port:process.env.PORT || 8081
})

server.on('connection',(socket) => {
    clients.push(socket)
    console.log('client connected');
    socket.send("hello from the server");


    socket.on('message',(message) => {
        console.log(`Recieved:${message}`);
        clients.forEach((socket)=>{
            socket.send(`--:${message}`);
        })
    });

    socket.on('close',() => {
        console.log('client disconnected');
        clients = clients.filter((client)=>{
            return client!==socket;
        })
    });
});

console.log(`websocket running on ${process.env.PORT || 8081}`);