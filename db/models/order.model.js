import { model, Schema } from "mongoose";


const schema = new Schema({

  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  } ,
 orderItems: [
  {
    product: {   type: Schema.Types.ObjectId, ref: 'Product' } , 
    quantity: Number ,
    price : Number , 
    priceAfterDiscount : Number
  }
] , 
totalOrderPrice : Number ,


address : {
  city : String , 
  street : String , 
  phone : String
} ,

paymentMethod : {
  type : String , 
  enum : ['cash' , 'card'] , 
  default : 'cash'
} ,

isPaid : {
  type : Boolean , 
  default : false
} , 

paidAt : {
  type : Date
} , 

isDelivered : {
  type : Boolean , 
  default : false
} , 

deliveredAt : {
  type : Date
}



} , {versionKey: false , timestamps: true})



export const Order = model('Order', schema)