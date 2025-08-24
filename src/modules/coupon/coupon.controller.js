
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"
import { deleteOne, getSingleItem } from "../handlers/refactor.js"
import { ApiFeature } from "../../utils/apiFeature.js"
import { Coupon } from "../../../db/models/coupon.model.js"


const addCoupon = catchError(async(req , res , next)=> {

    let couponExist = await Coupon.findOne({code : req.body.code})
    if (couponExist) return next(new AppError("coupon already exist" , 409))
    
    // console.log(req.user.name);
 
    let coupon = new Coupon(req.body)
      await coupon.save()
   return res.json({message : "coupon added successfully" , couponCreatedBy : req.user.name ,coupon})
})

const getCoupons = async (req , res , next)=> {
    let coupons = await Coupon.find()
    
  
    coupons || next(new AppError("coupons not found" , 404))
    !coupons || res.json({message : "coupons found successfully" ,  coupons })
}


const getCoupon = getSingleItem(Coupon)
const deleteCoupon = deleteOne(Coupon)

const updateCoupon = catchError(async(req , res , next)=> {

  
    let coupon = await Coupon.findByIdAndUpdate(req.params.id , req.body , {new : true})
    coupon || next(new AppError("coupon not found" , 404))
    !coupon || res.json({message : "coupon updated successfully" , coupon})
}
)





export {
    addCoupon , getCoupons , getCoupon , deleteCoupon , updateCoupon
}