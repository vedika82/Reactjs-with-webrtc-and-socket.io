const express = require("express")
const http = require("http")
const app = express()
const server = http.createServer(app)
const io = require("socket.io")
const io = socket(server)

server.listen (5000, ()=>console.log("server is running at port 5000"))