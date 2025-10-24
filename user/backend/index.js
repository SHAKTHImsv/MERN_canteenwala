const express= require("express")
const app=express()
const dotenv=require("dotenv")
const path=require("path")
const db=require("./config/db")
const cors=require("cors")
dotenv.config({path : path.join(__dirname,'config','config.env')})
db();
app.use(express.json())
app.use(cors())

const add=require('./router/cRouter')
app.use('/',add);
app.listen(process.env.PORT,()=>{
    console.log("Listening")
})