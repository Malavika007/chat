import { WebSocketServer } from "ws";
import http from "http";

let clients = [];

const PORT = process.env.PORT || 8081;

const server = http.createServer();

const wss = new WebSocketServer({
    server
});

wss.on("connection", (socket) => {
    clients.push(socket);
    console.log("client connected");

    socket.send("hello from the server");

    socket.on("message", (message) => {
        console.log(`Received: ${message}`);

        clients.forEach((client) => {
            if (client.readyState === 1) {
                client.send(`--: ${message}`);
            }
        });
    });

    socket.on("close", () => {
        console.log("client disconnected");

        clients = clients.filter((client) => client !== socket);
    });
});

server.listen(PORT, () => {
    console.log(`WebSocket running on ${PORT}`);
});