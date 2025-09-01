
import { Cart } from "../../../db/models/cart.model.js"
import { Order } from "../../../db/models/order.model.js"
import { Product } from "../../../db/models/product.model.js"
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"
import Stripe from 'stripe';
import dotenv from "dotenv";

dotenv.config();


const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);


const createCashOrder = catchError(async(req , res , next)=> {
 
    // get cart
    let cart = await Cart.findById(req.params.id)
    if (!cart) return next(new AppError("cart not found" , 404))

  
        // calculate total order price
        let totalOrderPricy = cart.totalCartPriceAfterCoupon || cart.totalCartPriceAfterDiscount || cart.totalCartPrice

       
        // create order
        let order = new Order({
          user : req.user._id,
          orderItems: cart.cartItems,
          address : req.body.address,
          totalOrderPrice : totalOrderPricy
        })
        
        await order.save()

        // incremen and decrement stock and sold
        let options = cart.cartItems.map( ( item )=> {

          return ({
            updateOne : {
              filter : { _id : item.product },
              update : { $inc : { stock : -item.quantity  , sold : item.quantity} }
            }
          })
        })

        await Product.bulkWrite(options)

        await Cart.findByIdAndDelete(req.params.id)
        res.json({message : "order created successfully" , order})
      
  })

   

const checkOutSession = catchError(async(req , res , next)=> {

  let cart = await Cart.findById(req.params.id)
  if (!cart) return next(new AppError("cart not found" , 404))


      // calculate total order price
      let totalOrderPricy = cart.totalCartPriceAfterCoupon || cart.totalCartPriceAfterDiscount || cart.totalCartPrice

  let session = await stripe.checkout.sessions.create({
     line_items : [
       {
        price_data : {
          currency : "egp" , 
          unit_amount : totalOrderPricy * 100 ,
          product_data : {
            name : req.user.name
          },
        },
        quantity : 1
       }
     ]
     ,
     mode : "payment" , 
     success_url : "http://localhost:3000/orders" , // url from frontend
     cancel_url : "http://localhost:3000/" , // url from frontend

     customer_email : req.user.email , 
     client_reference_id : req.params.id ,
     metadata : req.body.address 
  })
  // console.log(session.url);

res.json({message : "checkout session created successfully" , session})

})


const getAllOrders = catchError(async(req , res , next)=> {
 
let orders = await Order.find().populate("orderItems.product" , "title priceAfterDiscount -_id")

orders || next(new AppError("orders not found" , 404))
!orders || res.json({message : "orders found successfully" , orders})

})
 

const getUserOrders = catchError(async(req , res , next)=> {
  
let orders = await Order.find({user : req.user._id})

orders || next(new AppError("orders not found" , 404))
!orders || res.json({message : "orders found successfully" , orders})

})
 



export {
    createCashOrder , checkOutSession , getAllOrders , getUserOrders
}
