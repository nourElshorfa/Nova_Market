import Joi from "joi";


export const addProductValidation = Joi.object({
    title: Joi.string().min(2).max(50).required(),
    slug:Joi.string().min(2).max(50).required(),
    
})