const Product=require("../models/Products");
exports.getProducts=async(req,res)=>{
    try{
        let products=await Product.find();
        if(req.query.category){
            products=products.filter((p)=>p.category.toLowerCase()===req.query.category.toLowerCase());
        }
        if(req.query.sort==="ascending"){
            products.sort((a,b)=>a.price-b.price);
        }else if(req.query.sort==="descending"){
            products.sort((a,b)=>b.price-a.price);
        }
        res.json(products);
    }catch(error){
        res.status(500).json({message:error.message});
    }

    
}
exports.addproduct=async(req,res)=>{
    try{
        const {name,price,description,category}=req.body;
        const newproduct=new Product({name,price,description,category});
        await newproduct.save();
        res.status(201).json(newproduct);
    }catch(error){
        res.status(400).json({message:error.message});
    }
}
exports.updateproduct=async(req,res)=>{
    try{
        const {id}=req.params;
        const {name,price,description,category}=req.body;
        const updateproduct=await Product.findByIdAndUpdate(id,{name,price,description,category},{new:true});
        if(!updateproduct){
            return res.status(404).json({message:"Product not found"});
        }
        res.json(updateproduct);
    }catch(error){
        res.status(400).json({message:error.message});
    }
}
exports.deleteproduct=async(req,res)=>{
    try{
        const {id}=req.params;
        const deleteproduct=await Product.findByidandDelete(id);
        if(!deleteproduct){
            return res.status(404).json({message:"Product not found"});
        }
        res.json(deleteproduct);
    }catch(error){
        res.status(400).json({message:error.message});
    }
}
