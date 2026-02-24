const express=require("express");
const router=express.Router();
const {getCart,addItemToCart,removeFromCart,updateQuantity}=require("../controllers/CartControllers");

router.get("/get",getCart);
router.post("/post",addItemToCart);
router.delete("/delete/:id",removeFromCart);
router.put("/update/:id",updateQuantity);

module.exports=router;