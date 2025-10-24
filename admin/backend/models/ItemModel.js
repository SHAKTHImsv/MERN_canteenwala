const mongoose=require("mongoose")

const ItemModel=mongoose.Schema({
    FoodName:String,
    FoodPrice:Number,
    quantity:Number,
    canteenname:String,
    subcanteenname:String
})

module.exports=mongoose.model("itens",ItemModel)