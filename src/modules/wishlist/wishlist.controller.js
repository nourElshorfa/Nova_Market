
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"
import { User } from "../../../db/models/user.model.js"




const addToWishlist = catchError(async(req , res , next)=> {

    let wishlist = await User.findByIdAndUpdate(req.user._id , {$addToSet : {wishlist : req.body.product}} , {new : true})
    .populate("wishlist" , "title priceAfterDiscount _id")

    wishlist || next(new AppError("wishlist not found" , 404))
    !wishlist || res.json({message : "wishlist updated successfully" , wishlist : wishlist.wishlist})
}
)

const removeFromWishlist = catchError(async(req , res , next)=> {

    let wishlist = await User.findByIdAndUpdate(req.user._id , {$pull : {wishlist : req.body.product}} , {new : true})

    
    wishlist || next(new AppError("wishlist not found" , 404))
    !wishlist || res.json({message : "product deleted successfully from wishlist" , wishlist : wishlist.wishlist})
}
)

const getUserWishlist = catchError(async(req , res , next)=> {

    let wishlist = await User.findById(req.user._id).populate("wishlist")
    
    wishlist || next(new AppError("wishlist not found" , 404))
    !wishlist || res.json({message : "Your wishlist found successfully" , wishlist})
}
)




export {
    addToWishlist , removeFromWishlist , getUserWishlist
}