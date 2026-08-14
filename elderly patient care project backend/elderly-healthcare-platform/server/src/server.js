require("dotenv").config();

const http = require("http");
const { Server } = require("socket.io");

const app = require("./app");
const connectDB = require("./config/db");



// DATABASE CONNECTION

connectDB();




// CREATE SERVER

const server = http.createServer(app);




// SOCKET.IO CONFIG

const io = new Server(server,{

  cors:{

    origin:
      process.env.CLIENT_URL ||
      "http://localhost:5173",

    methods:[
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE"
    ],

    credentials:true

  }

});




// MAKE SOCKET GLOBAL

global.io = io;



io.on("connection",(socket)=>{


  console.log(
    "User connected:",
    socket.id
  );


  socket.on(
    "disconnect",
    ()=>{

      console.log(
        "User disconnected:",
        socket.id
      );

    }
  );


});





// START SERVER

const PORT =
process.env.PORT || 5000;



server.listen(
PORT,
()=>{

console.log(
`Server running on port ${PORT}`
);

});





// ERROR HANDLING

server.on(
"error",
(error)=>{

console.error(
"Server Error:",
error.message
);

});



process.on(
"unhandledRejection",
(error)=>{

console.error(
"Unhandled Rejection:",
error.message
);

});