import Joi from "joi";


export const addUserValidation = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().required(),
    role: Joi.string().enum("user" , "admin").required(),
    
})