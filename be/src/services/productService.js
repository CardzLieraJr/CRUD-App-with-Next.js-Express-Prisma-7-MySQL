const prisma = require("../prisma");


exports.getProducts = () => {

    return prisma.product.findMany();

};


exports.createProduct = (data)=>{

    return prisma.product.create({
        data
    });

};


exports.deleteProduct = (id)=>{

    return prisma.product.delete({
        where:{
            id:Number(id)
        }
    });

};