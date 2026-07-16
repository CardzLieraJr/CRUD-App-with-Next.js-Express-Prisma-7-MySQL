const service = require("../services/productService");


exports.getAll = async(req,res)=>{

    const products = await service.getProducts();

    res.json(products);

};



exports.create = async(req,res)=>{

    const product = await service.createProduct(req.body);

    res.json(product);

};



exports.remove = async(req,res)=>{

    await service.deleteProduct(req.params.id);

    res.json({
        message:"Deleted"
    });

};