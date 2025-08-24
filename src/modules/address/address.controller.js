
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"
import { User } from "../../../db/models/user.model.js"




const addAddress = catchError(async(req , res , next)=> {

    let address = await User.findByIdAndUpdate(req.user._id , {$push : {address : req.body}} , {new : true})

    address || next(new AppError("address not found" , 404))
    !address || res.json({message : "address Added successfully" , address : address.address})
}
)

const removeAddress = catchError(async(req , res , next)=> {

    let address = await User.findByIdAndUpdate(req.user._id , {$pull : {address : {_id : req.params.id}} } , {new : true})

    
    address || next(new AppError("address not found" , 404))
    !address || res.json({message : "product deleted successfully from address" , address : address.address})
}
)

const getUserAddress = catchError(async(req , res , next)=> {

    let address = await User.findById(req.user._id)
    
    address || next(new AppError("address not found" , 404))
    !address || res.json({message : "Your address found successfully" , userName : address.name  , address : address.address})
}
)




export {
    addAddress , removeAddress , getUserAddress
}