const express=require("express");
const router=express.Router();
const {getProducts,addproduct,updateproduct,deleteproduct}=require("../controllers/ProductControllers");
router.get("/getProducts",getProducts);
router.post("/addproduct",addproduct);
router.put("/updateproduct/:id",updateproduct);
router.delete("/deleteproduct/:id",deleteproduct);
module.exports=router;
