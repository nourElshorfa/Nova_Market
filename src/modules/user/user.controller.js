
import { User } from "../../../db/models/user.model.js"
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"
import { deleteOne, getSingleItem } from "../handlers/refactor.js"
import { ApiFeature } from "../../utils/apiFeature.js"


const addUser = catchError(async(req , res , next)=> {
     
    let user = new User(req.body)
      await user.save()
    res.json({message : "User added successfully" , user})
})

const getUsers = async (req , res , next)=> {

    let apiFeature = new ApiFeature(User.find() , req.query).pagination().sort().fields().search().filter(req)
    
    let pageNumber = apiFeature.pageNumber
     let limit = apiFeature.limit
    let users = await apiFeature.mongooseQuery
    let count = await User.countDocuments()

    
    users || next(new AppError("users not found" , 404))
    !users || res.json({message : "users found successfully" , limit , pageNumber , Total : count  , users })
}


const getUser = getSingleItem(User)
const deleteUser = deleteOne(User)

const updateUser = catchError(async(req , res , next)=> {

    let user = await User.findByIdAndUpdate(req.params.id , req.body , {new : true})
    user || next(new AppError("user not found" , 404))
    !user || res.json({message : "user updated successfully" , user})
}
)





export {
    addUser , getUsers , getUser , deleteUser , updateUser
}