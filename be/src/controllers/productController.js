const service = require("../services/productService");


exports.getAll = async(req,res)=>{

    const products = await service.getProducts();

    res.json(products);

};



exports.create = async(req,res)=>{

    const product = await service.createProduct(req.body);

    res.json(product);

};



exports.update = async(req,res)=>{

    try {

        const product = await service.updateProduct(
            req.params.id,
            {
                ...req.body,
                price: Number(req.body.price)
            }
        );

        res.json(product);

    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



exports.remove = async(req,res)=>{

    await service.deleteProduct(req.params.id);

    res.json({
        message:"Deleted"
    });

};