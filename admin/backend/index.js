const express=require("express")
const app=express()
const path=require("path")
const dotenv=require("dotenv")
const db=require('./config/db')
const cors=require("cors")

dotenv.config({path:path.join(__dirname,'config','config.env')})
db();
app.use(express.json())
app.use(cors())
const add=require("./routers/addRoute")
app.use("/",add)
app.listen(process.env.PORT,()=>{
    console.log("Listening")
})