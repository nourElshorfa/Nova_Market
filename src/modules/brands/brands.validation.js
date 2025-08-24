import Joi from "joi";


export const addBrandValidation = Joi.object({
    name: Joi.string().required(),
    logo: Joi.object(),
    desc:Joi.string().min(3).max(300),
    price:Joi.number().required(),
    stock:Joi.number().required().min(0),
    category:Joi.string().hex().required()
})