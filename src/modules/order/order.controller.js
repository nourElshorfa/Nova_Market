
import { Order } from "../../../db/models/order.model.js"
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"








const createCashOrder = catchError(async(req , res , next)=> {
    
  
}
)

   

const createCardOrder = catchError(async(req , res , next)=> {

   
    

})


const getAllOrders = catchError(async(req , res , next)=> {
 
let orders = await Order.find()

orders || next(new AppError("orders not found" , 404))
!orders || res.json({message : "orders found successfully" , orders})

})
 

const getUserOrders = catchError(async(req , res , next)=> {
  
let orders = await Order.find({user : req.user._id})

orders || next(new AppError("orders not found" , 404))
!orders || res.json({message : "orders found successfully" , orders})

})
 



export {
    createCashOrder , createCardOrder , getAllOrders , getUserOrders
}
