import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import userRoute from "./routes/user.route.js";
import rideRoute from "./routes/ride.routes.js";
import bookRideRoutes from "./routes/bookRide.routes.js";
import { Server } from "socket.io";
import http from 'http';
import messageModel from "./models/message.model.js";
dotenv.config();

const app = express();

// 1. db conection 
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

   app.use(cors({ origin: ["http://localhost:5173","https://ride-8ok0ffk6g-bhavika-sb-projects.vercel.app"], credentials: true}));
 


// 2. routes 
app.use(express.json());
app.use("/api/users", userRoute);
app.use("/api/rides", rideRoute);
app.use("/api/bookings", bookRideRoutes);
////  3. socket connection ----------------------------------

const server = http.createServer(app); // create http server


const io = new Server(server, {
   cors: {
     origin: [
       "http://localhost:5173",
       "https://ride-8ok0ffk6g-bhavika-sb-projects.vercel.app",
     ],
     methods: ["GET", "POST"],
     credentials: true,
   },
 });

/// socket logic 
const users= {};
io.on("connection", (socket) => {

  console.log("User connected",socket.id);

  socket.on("join", (userId)=>{
   users[userId] = socket.id;
   console.log(users);
  });

  // SEND MESSAGE

  socket.on(
   "send_message",
   async (data) => {

      console.log(data);

      // SAVE MESSAGE

      await messageModel.create({

         senderId:
            data.senderId,

         senderName:
            data.senderName,

         receiverId:
            data.receiverId,

         message:
            data.message

      });

      // RECEIVER SOCKET

      const receiverSocketId =
         users[data.receiverId];

      // SEND ONLY TO RECEIVER

      io.to(receiverSocketId).emit(
         "receive_message",
         data
      );

   }
);


// TYPING EVENT

socket.on("typing", (data) => {

   const receiverSocketId =
      users[data.receiverId];

   io.to(receiverSocketId).emit(
      "show_typing",
      data
   );

});


// DISCONNECT

socket.on("disconnect", () => {

   for (const userId in users) {

      if (
         users[userId] === socket.id
      ) {

         delete users[userId];

         break;

      }

   }

   console.log("User disconnected");

});

});


const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
