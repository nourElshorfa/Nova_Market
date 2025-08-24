import { AppError } from "../utils/appError.js"



export const validate = (schema)=> {

    return (req , res , next)=> {
    
    let filters = {}

     if (req.file) {
    filters  = {img: req.file,...req.body , ...req.params , ...req.query}
     } else {
    filters = {...req.body , ...req.params , ...req.query}
    }

      
        let {error} = schema.validate(filters, {abortEarly : false})
        if(!error) {
            next()
        } else {
            let errmsg = error.details.map(el => el.message)
            next(new AppError(errmsg , 401))
        }
    }

}