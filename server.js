const express = require("express")
const http = require("http")
const app = express()
const server = http.createServer(app)
const io = require("socket.io")(server, {
	cors: {
		origin: "http://localhost:3000",
		methods: [ "GET", "POST" ]
	}
})

// to connect two users
io.on("connection",(socket) =>{
    socket.emit("me", socket.id)

// to discoonect when needed
    socket.on("disconnect", ()=>{
        socket.broadcast.emit ("callEnded")
    })
// to call a user when needed
    socket.on("callUser",(data)=>{
        io.to(data.userToCall).emit("callUser", {signal:data.signalData, from: data.from, name:data.name})
    })
// to answer the call of a user
    socket.on("answerCall",(data)=> io.to(data.to).emit("callAccepted", data.signal))
})

server.listen (5000, ()=>console.log("server is running at port 5000"))
