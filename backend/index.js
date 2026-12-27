// import
require('dotenv').config() //load .env contents in to process.env by default
const express = require('express')
const cors = require('cors')
const routes = require('./routes/allRoutes')
require('./config/db')

//cerate server using express
const server = express()

// enable cors in server
server.use(cors())

// parse json res to js
server.use(express.json()) 

// use route in server
server.use(routes)

//handling static file 
server.use('/uploads',express.static('./uploads'))

// setup a port number to run server in the internet
const PORT = process.env.PORT

// start server to listen client request to that port 
server.listen(PORT, () => {
    console.log("server started");
})

//resolve api using express
server.get('/', (req, res) => {
    res.status(200).send(`<h1>server started and waiting for the client request</h1>`)
})

