const Joi = require('joi');

const productSchema=Joi.object({
    product:Joi.object({
        title:Joi.string().required(),
        description:Joi.string().required(),
        price:Joi.number().required().min(0),
        category: Joi.string().valid("Jar", "Pillar", "Tea Light", "Decorative", "Gift").required(),
        image:Joi.object({
            filename:Joi.string().required(),
            url:Joi.string().required()
        })
    }).required()
});

const userSchema=Joi.object({
    user:Joi.object({
        email:Joi.string().email().required(),
        username: Joi.string().required(),
        password: Joi.string().required()
    }).required()
});

const loginSchema = Joi.object({
    username: Joi.string().required(),
    password: Joi.string().required()
});

const contactSchema=Joi.object({
    contact:Joi.object({
        name:Joi.string().required(),
        email:Joi.string().email().required(),
        subject:Joi.string().required(),
        message:Joi.string().required(),
    }).required()
});

const orderSchema = Joi.object({
    order: Joi.object({
        products: Joi.array().items(
            Joi.object({
                product: Joi.string().required(),
                quantity: Joi.number().integer().min(1).required()
            }).required()
        ).min(1).required()
    }).required()
});

module.exports = {
    productSchema,
    userSchema,
    loginSchema,
    contactSchema,
    orderSchema
};