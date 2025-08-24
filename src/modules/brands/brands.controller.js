import slugify from "slugify"
import { Brand } from "../../../db/models/brand.model.js"
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"
import { deleteOne, getAllItems, getSingleItem } from "../handlers/refactor.js"
import { ApiFeature } from "../../utils/apiFeature.js"


const addBrand = catchError(async(req , res , next)=> {
    
    req.body.slug = slugify(req.body.name)
   if(req.file) req.body.logo = req.file.filename
    let brand = new Brand(req.body)
      await brand.save()
    res.json({message : "brand added successfully" , brand})
})

const getBrands = async (req , res , next)=> {

    let apiFeature = new ApiFeature(Brand.find() , req.query).pagination().sort().fields().search().filter(req)
    
    let pageNumber = apiFeature.pageNumber
     let limit = apiFeature.limit
    let brands = await apiFeature.mongooseQuery
    let count = await Brand.countDocuments()

    
    brands || next(new AppError("brands not found" , 404))
    !brands || res.json({message : "brands found successfully" , limit , pageNumber , Total : count  , brands })
}


const getBrand = getSingleItem(Brand)
const deleteBrand = deleteOne(Brand)

const updateBrand = catchError(async(req , res , next)=> {

    if(req.body.name) req.body.slug = slugify(req.body.name)
    if(req.file) req.body.logo = req.file.filename
    let brand = await Brand.findByIdAndUpdate(req.params.id , req.body , {new : true})
    brand || next(new AppError("brand not found" , 404))
    !brand || res.json({message : "brand updated successfully" , brand})
}
)





export {
    addBrand , getBrands , getBrand , deleteBrand , updateBrand
}