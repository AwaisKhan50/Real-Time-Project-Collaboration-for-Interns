import dotenv from "dotenv";
import http from "http";

import { Server } from "socket.io";
import app from './src/app.js'

// import app from "./app.js";
import connectDB from './src/config/db.js'

import socketHandler from "./src/sockets/socketHandler.js";


dotenv.config();


await connectDB();


const server =
  http.createServer(app);


const io =
  new Server(server, {
    cors: {
      origin:
        process.env.CLIENT_URL,
      credentials: true,
    },
  });


app.set(
  "io",
  io
);


socketHandler(io);


const PORT =
  process.env.PORT || 5000;


server.listen(
  PORT,
  () => {
    console.log(
      `Server running on port ${PORT}`
    );
  }
);