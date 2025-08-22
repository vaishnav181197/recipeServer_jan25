require('dotenv').config()

const express=require('express')
const cors=require('cors')
require('./Connection/dbconnect')
const router=require('./Routes/routes')

const server=express()

server.use(cors())
server.use(express.json())
server.use(router)




const PORT=3000||process.env.PORT

server.listen(PORT,()=>{
    console.log("Server Running at:",PORT)
})

