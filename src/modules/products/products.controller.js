import slugify from "slugify"
import { Product } from "../../../db/models/product.model.js"
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"
import { deleteOne, getSingleItem } from "../handlers/refactor.js"
import { ApiFeature } from "../../utils/apiFeature.js"



const addProduct = catchError(async(req , res , next)=> {


     req.body.imgCover = req.files.imgCover[0].filename
     req.body.images = req.files.images.map(img => img.filename)
    req.body.slug = slugify(req.body.title)

    let product = new Product(req.body)
      await product.save()
    res.json({message : "product added successfully" , product})
})


const getProducts = async(req , res , next)=> {
  let apiFeature = new ApiFeature(Product.find() , req.query).pagination().sort().fields().search().filter(req)

  let pageNumber = apiFeature.pageNumber
   let limit = apiFeature.limit
   let products = await apiFeature.mongooseQuery
   let count = await Product.countDocuments()
  
  products || next(new AppError("products not found" , 404))
  !products || res.json({message : "products found successfully"  ,   Total : count , limit , pageNumber , products})


}



const getProduct = getSingleItem(Product)
const deleteProduct = deleteOne(Product)


const updateProduct = catchError(async(req , res , next)=> {
   if(req.body.title) req.body.slug = slugify(req.body.title)
    let product = await Product.findByIdAndUpdate(req.params.id , req.body , {new : true})

  product || next(new AppError("product not found" , 404))
 !product || res.json({message : "product updated successfully" , product})
}
)



export {
    addProduct , getProducts , getProduct , deleteProduct , updateProduct
}