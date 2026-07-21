const prisma = require("../prisma");


exports.getProducts = () => {

    return prisma.product.findMany();

};


exports.createProduct = (data)=>{

    return prisma.product.create({
        data
    });

};

exports.updateProduct = (id, data)=>{

    return prisma.product.update({
        where:{
            id:Number(id)
        },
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