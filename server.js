const express = require("express");

const http = require("http");

const path = require("path");

const { Server } = require("socket.io");

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

/* ---------------- STATIC FILES ---------------- */

app.use(express.static(path.join(__dirname, "remote-control")));

/* ---------------- SOCKET CONNECTION ---------------- */

io.on("connection", (socket) => {
  console.log("Device Connected : ", socket.id);

  socket.on("play", () => {
    console.log("PLAY EVENT");

    io.emit("play");
  });

  socket.on("pause", () => {
    console.log("PAUSE EVENT");

    io.emit("pause");
  });

  socket.on("next", () => {
    console.log("NEXT EVENT");

    io.emit("next");
  });

  socket.on("previous", () => {
    console.log("PREVIOUS EVENT");

    io.emit("previous");
  });

  socket.on("disconnect", () => {
    console.log("Device Disconnected");
  });

  socket.on("player-data", (data) => {
    // console.log("PLAYER DATA : ", data.position);

    socket.broadcast.emit("player-data", data);
  });

  socket.on("seek", (value) => {
    console.log("SERVER SEEK : ", value);

    io.emit("seek", value);
  });

  socket.on("volume", (value) => {
    io.emit("volume", value);
  });

  socket.on("queue-data", (data) => {
    console.log("QUEUE DATA : ", data);

    io.emit("queue-data", data);
  });

  socket.on("play-index", (index) => {
    console.log("PLAY INDEX : ", index);

    io.emit("play-index", index);
  });
});

/* ---------------- START SERVER ---------------- */

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});
