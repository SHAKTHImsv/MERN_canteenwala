const express=require("express")
const router=express.Router()

const addController=require("../controllers/addController")

router.route("/items").post(addController.addItem)
router.route("/items").get(addController.viewItems)
router.route("/items/:id").delete(addController.deleteItem)

module.exports=router