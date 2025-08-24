
import { Cart } from "../../../db/models/cart.model.js"
import { Coupon } from "../../../db/models/coupon.model.js"
import { Product } from "../../../db/models/product.model.js"
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"

function calculateTotalCartPrice(isCartExist){

    isCartExist.totalCartPriceAfterDiscount  = isCartExist.cartItems.reduce( (acc , item)=> {
    return acc += item.priceAfterDiscount * item.quantity
} , 0 )

if (isCartExist.discount){
isCartExist.totalCartPriceAfterCoupon =  isCartExist.totalCartPriceAfterDiscount - (isCartExist.totalCartPriceAfterDiscount * isCartExist.discount)  / 100  

}} 







const addToCart = catchError(async(req , res , next)=> {
    
  
   let isCartExist = await Cart.findOne({user : req.user._id})
   let product = await Product.findById(req.body.product)

   if (!product) return next(new AppError("product not found" , 404))

    req.body.price = product.price
    req.body.priceAfterDiscount = product.priceAfterDiscount

    req.body.totalCartPriceAfterDiscount = req.body.priceAfterDiscount * req.body.quantity
    // req.body.totalCartPrice = req.body.price * req.body.quantity

    if (req.body.quantity > product.stock) return next(new AppError("out of stock" , 400))


   if (!isCartExist){
    let cart = new Cart({
        user : req.user._id,
        cartItems : [req.body], 
        totalCartPrice : req.body.totalCartPrice , 
        totalCartPriceAfterDiscount : req.body.totalCartPriceAfterDiscount
    })
    await cart.save()
    return  res.json({message : "cart created successfully" , cart })
   } 

   else {
     let item = isCartExist.cartItems.find( (item)=> item.product == req.body.product)
    if (item) {
        item.quantity += req.body.quantity || 1
        if(item.quantity > product.stock) return next(new AppError("out of stock" , 400))
    }

     if (!item) isCartExist.cartItems.push(req.body)

     calculateTotalCartPrice(isCartExist)

     await isCartExist.save()

       res.json({message : "cart updated successfully" ,  cart : isCartExist })
     
   }}
)

   

const updateQuantity = catchError(async(req , res , next)=> {

    let cart = await Cart.findOneAndUpdate( {user : req.user._id })
    if (!cart) return next(new AppError("cart not found" , 404))

    let item = cart.cartItems.find(  (item)=> item.product == req.params.id)

    if (!item) return next(new AppError("item not found" , 404))
    item.quantity = req.body.quantity

    calculateTotalCartPrice(cart)
      
    await cart.save()
    res.json({message : "cart updated successfully" ,  cart })
    

})


const removeItem = catchError(async(req , res , next)=> {
  
   // let cart = await Cart.findOneAndUpdate({user : req.user._id} , {$pull : {cartItems : {product : req.params.id}} } , {new : true}) // if you want to delete with _id of product
    let cart = await Cart.findOneAndUpdate({user : req.user._id} , {$pull : {cartItems : {_id : req.params.id}} } , {new : true}) // if you want to delete with _id of cartItems // Recommended bec. of Indexing
    if (!cart) return next(new AppError("cart not found" , 404))

    calculateTotalCartPrice(cart)

    await cart.save()
   res.json({message : "product deleted from cart successfully" ,  cart })

})
 

const getUserCart = catchError(async(req , res , next)=> {
  
    let cart = await Cart.findOne({user : req.user._id})

    if (!cart) return next(new AppError("cart not found" , 404))
    res.json({message : "cart found successfully" ,  cart })

})
 

const clearCart = catchError(async(req , res , next)=> {
  
    let cart = await Cart.findOneAndDelete({user : req.user._id})

    if (!cart) return next(new AppError("cart not found" , 404))

    res.json({message : "cart deleted successfully" ,  cart })


})


const applyCoupon = catchError(async(req , res , next)=> {
  
  let coupon = await Coupon.findOne({code : req.body.code , expires : {$gte : Date.now()}})
  if (!coupon) return next(new AppError("coupon is Invalid" , 404))
    console.log(coupon.discount);
    
    let cart = await Cart.findOne({user : req.user._id})

    cart.discount = coupon.discount 
    calculateTotalCartPrice(cart)
   
   
    await cart.save()
    res.json({message : "coupon applied successfully" ,  cart  })

})



export {
   addToCart , updateQuantity , removeItem , getUserCart , clearCart , applyCoupon
}
