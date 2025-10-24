const mongoose=require("mongoose")

const cmodel=new mongoose.Schema({
    name: String,
    email: String,
    message: String
})

module.exports=mongoose.model("contact_model",cmodel);