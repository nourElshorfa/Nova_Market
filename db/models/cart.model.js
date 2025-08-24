import { model, Schema } from "mongoose";


const schema = new Schema({

  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  } ,
 cartItems: [
  {
    product: {   type: Schema.Types.ObjectId, ref: 'Product' } , 
    quantity: {   type: Number ,  default: 1 } , 
    price : Number , 
    priceAfterDiscount : Number
 }
] , 
totalCartPrice : Number ,
discount : Number ,
totalCartPriceAfterDiscount : Number , 
totalCartPriceAfterCoupon : Number  




} , {versionKey: false , timestamps: true})



export const Cart = model('Cart', schema)