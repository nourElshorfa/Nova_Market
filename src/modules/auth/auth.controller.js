import { User } from "../../../db/models/user.model.js"
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const signup = catchError(async(req , res , next)=> {

    let user = new User(req.body)
    await user.save()
    let token = jwt.sign({id : user._id , name : user.name ,role : user.role} , process.env.SECRET_KEY)
    res.json({message : "signup successfully" , token , user})
}
)
export const signin = catchError(async(req , res , next)=> {

    let user = await User.findOne({email : req.body.email})

    
    if (user && bcrypt.compareSync(req.body.password , user.password)) {
        // console.log("moshkla hena owa el if");
        
        let token = jwt.sign({id : user._id , role : user.role} ,process.env.SECRET_KEY)
        res.json({message : "signin successfully" , token , user})
    }
    next(new AppError("email or password not correct" , 404))
   
})


export const changePassword = catchError(async(req , res , next)=> {

    let user = await User.findOne({email : req.body.email})    
    
    if (user && bcrypt.compareSync(req.body.oldPassword , user.password)) {
        await User.findOneAndUpdate({email : req.body.email} , {password : req.body.newPassword , passwordChangeAt : Date.now()} )
        let token = jwt.sign({id : user._id , role : user.role} , process.env.SECRET_KEY)
        res.json({message : "password changed successfully" , token , user})
    }
    next(new AppError("email or password not correct" , 404))
   
})

export const protectedRoutes = catchError(async(req , res , next)=> {

    let {token} = req.headers
    let userPayload = null
    if(!token) return next(new AppError("token not found" , 404))


jwt.verify(token , process.env.SECRET_KEY , (err , decoded)=> {
   if (err) next (new AppError("invalid token" , 401))
    userPayload = decoded
})
    
    let user = await User.findById(userPayload.id)
   
    if(!user) return next(new AppError("user not found" , 404))
     
        if(user.passwordChangeAt){
            let time = parseInt(user.passwordChangeAt.getTime() / 1000)
            if ( time > userPayload.iat) return next(new AppError("invalid token  ... login again" , 404))
        }
        // console.log(user);
        req.user = user
        next()
 
})


export const allowedTo = (...roles)=> {
    // console.log(roles);
    return catchError(async(req , res , next)=> {

        if(roles.includes(req.user.role)){
          return  next()
        } 
        return next(new AppError("you are not authorized to access this endpoint" , 401))
       
    })


}