import slugify from "slugify"
import { SubCategory } from "../../../db/models/subcategory.model.js"
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"
import { deleteOne, getSingleItem } from "../handlers/refactor.js"
import { ApiFeature } from "../../utils/apiFeature.js"

const addsubCategory = catchError(async(req , res , next)=> {
    
    
    req.body.slug = slugify(req.body.title)
    
    let subCategory = new SubCategory(req.body)
      await subCategory.save()
    res.json({message : "subCategory added successfully" , subCategory})
})

const getsubCategories = catchError(async(req , res , next)=> {
  
    let apiFeature = new ApiFeature(SubCategory.find() , req.query).pagination().sort().fields().search().filter(req)


    let pageNumber = apiFeature.pageNumber
     let limit = apiFeature.limit
     let subCategories = await apiFeature.mongooseQuery

     let count = await SubCategory.countDocuments()
    
    subCategories || next(new AppError("subCategories not found" , 404))
    !subCategories || res.json({message : "subCategories found successfully"  ,  Total : count , limit , pageNumber , subCategories})
}
)
const getsubCategory = getSingleItem(SubCategory)

const deletesubCategory = deleteOne(SubCategory)

const updatesubCategory = catchError(async(req , res , next)=> {
    req.body.slug = slugify(req.body.title)
 let subCategory = await SubCategory.findByIdAndUpdate(req.params.id , req.body , {new : true})

  subCategory || next(new AppError("subCategory not found" , 404))
 !subCategory || res.json({message : "subCategory updated successfully" , subCategory})
}
)





export {
    addsubCategory , getsubCategories , getsubCategory , deletesubCategory , updatesubCategory
}