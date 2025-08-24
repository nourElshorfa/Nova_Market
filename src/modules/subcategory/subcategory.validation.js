import Joi from "joi";


export const addsubCategoryValidation = Joi.object({
    title: Joi.string().required(),
    img: Joi.object(),
    category: Joi.string().required()
})