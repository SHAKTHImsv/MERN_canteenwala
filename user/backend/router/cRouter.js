const express=require("express");
const { addContact, viewContact, deleteContact } = require("../controllers/contactController");
const app=express()
const router=express.Router();

router.route('/contact').post(addContact)
router.route('/contact').get(viewContact)
router.route('/contact/:id').delete(deleteContact)
module.exports=router