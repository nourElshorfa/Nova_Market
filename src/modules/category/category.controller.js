import slugify from "slugify"
import { Category } from "../../../db/models/category.model.js"
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"
import { deleteOne, getSingleItem } from "../handlers/refactor.js"
import { ApiFeature } from "../../utils/apiFeature.js"

const addCategory = catchError(async(req , res , next)=> {
    
    // console.log(req.file);
    
    req.body.slug = slugify(req.body.name)
  if(req.file)  req.body.img = req.file.filename 
    let category = new Category(req.body)
      await category.save()
    res.json({message : "Category added successfully" , category})
})

const getCategories = async (req , res , next)=> {

  let pageNumber = req.query.page * 1  || 1
  let limit = 5
  let skip = (req.query.page - 1) * limit

  let categories = await Category.find().skip(skip).limit(limit)
   
   let count = await Category.countDocuments()
   categories || next(new AppError("Categories not found" , 404))
   !categories || res.json({message : "Categories found successfully"  ,  Total : count , limit , pageNumber , categories})

}
const getCategory = getSingleItem(Category)
const deleteCategory =  deleteOne(Category)

const updateCategory = catchError(async(req , res , next)=> {
    req.body.slug = slugify(req.body.name)
    if(req.file) req.body.img = req.file.filename
 let category = await Category.findByIdAndUpdate(req.params.id , req.body , {new : true})

  category || next(new AppError("Category not found" , 404))
 !category || res.json({message : "Category updated successfully" , category})
}
)





export {
    addCategory , getCategories , getCategory , deleteCategory , updateCategory
}