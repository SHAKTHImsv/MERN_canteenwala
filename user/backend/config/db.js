const mongoose=require("mongoose")

const connect=()=>{
    mongoose.connect(process.env.DB_URL).then(()=>{
    console.log("DB Connected")
})}

module.exports=connect;