import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import cors from "cors";
import { disconnect } from "cluster";

const PORT = 3000;

const app = express(); // express application instance, only http req, not the two way needed for websocket

const server = createServer(app);
//  sets up a native Node.js HTTP server and injects your app into it.

const io = new Server(server, {
  cors: {
    origin: "http://localhost:4200",
    methods: ["GET", "POST"],
    credentials: true,
  },
});
// instantiate socket server and  binds it to the HTTP server.
// Socket.IO cannot run on its own; it needs to attach itself to a base server so it can intercept specific incoming connection requests (like WebSockets) before Express can process them

app.use(cors());
app.use(express.json());

io.on("connection", (socket) => {
  console.log("Socket Connection made.");
  console.log(`Socket Id : ${socket.id}`);
  console.log(`Emitting Event : hello`);

  socket.on("disconnect", () => {
    console.log(`Socket with id : ${socket.id} disconnected.`)
  })

  socket.on("message-all", (data) => {
    console.log(`Message Received from frontend for all : ${JSON.stringify(data)}`)
    socket.broadcast.emit("message-all", data)
  })

  socket.on("message-room", (data) => {
    console.log(`Message Received from frontend for a room : ${JSON.stringify(data)}`)
    socket.broadcast.to(data.to).emit("message-room", data)
  })

  socket.on("join-room", (data) => {
    console.log("Someone wants to join the room with data : ", JSON.stringify(data), " :  Socket Id: ", socket.id);
    socket.join(data.roomName)
  })
});

app.get("/", (req, res) => {
  res.send("Hello");
});

server.listen(PORT, () => {
  console.log(`Server running on port : ${PORT}`);
});
