import { User } from "../../db/models/user.model.js"
import { AppError } from "../utils/appError.js"


export const checkEmail = async(req , res , next)=> {

    let isExist = await User.findOne({email : req.body.email})
    isExist || next()
    !isExist || next(new AppError("email already exist" , 409))
  
}