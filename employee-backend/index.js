
const cors = require('cors')
require('dotenv').config()
require('./Config/db')

const express = require('express')
const server = express()

// CHECK JWT SECRET
console.log(
    "JWT SECRET:",
    process.env.JWT_SECRET ? "Loaded successfully" : "Not Loaded"
)

server.use(cors())
server.use(express.json())

// ROUTES
server.use('/api/auth', require('./routes/authRoutes'))
server.use('/api/tasks', require('./routes/taskRoutes'))

// HOME
server.get('/', (req, res) => {
    res.send("Hello from TaskFlow Backend")
})

// SERVER
const PORT = 3000

server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`)
})
