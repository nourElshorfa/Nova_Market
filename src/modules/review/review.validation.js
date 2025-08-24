import Joi from "joi";


export  const addReviewValidation = Joi.object({
    rating: Joi.number().required(),
    comment:Joi.string().min(3).max(300),
    product:Joi.string().hex().required(),
    user:Joi.string().hex()
})
