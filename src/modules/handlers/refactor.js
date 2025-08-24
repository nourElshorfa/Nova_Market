import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"


export const deleteOne = (model)=> {
    return catchError(async(req , res , next)=> {
        let document = await model.findByIdAndDelete(req.params.id)
         document ||   next(new AppError("document not found" , 404))
        !document ||   res.json({message : "document deleted successfully" , document})
    })
}

export const getSingleItem = (model)=> {

    return catchError(async(req , res , next)=> {
        let item = await model.findById(req.params.id)
         item || next(new AppError("item not found" , 404))
         !item || res.json({message : "item found successfully" , item})
       
    })
}

export const getAllItems = (model )=>{
     return catchError(async(req , res , next)=> {
        let pageNumber = req.query.page * 1 || 1
if(pageNumber < 1) pageNumber = 1
let limit = req.query.limit || 2
console.log(req.query);



        let skip = (parseInt(pageNumber) - 1) * limit
        let items = await model.find().skip(skip).limit(limit)
        let count = await model.countDocuments()
         items || next(new AppError("items not found" , 404))
         !items || res.json({message : "items found successfully", pageNumber , count , items})
    
    })
}








