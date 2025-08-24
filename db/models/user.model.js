import { model, Schema, Types } from "mongoose";
import bcrypt from "bcrypt"


const schema = new Schema({

    name : {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    } , 
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user', 
        required: true
    }, 
   isBlocked: {
        type: Boolean,
        default: false
    },
    confirmEmail: {
        type: Boolean,
        default: false
    } , 
    passwordChangeAt: Date , 

    wishlist: [{
        type: Types.ObjectId,
        ref: 'Product'
    }] ,
    address : [{
        city : String , 
        phone : String , 
        street : String
    }]

} , {versionKey: false , timestamps: true})

schema.pre("save" , function() {
 this.password = bcrypt.hashSync(this.password , 8)
})

schema.pre("findOneAndUpdate" , function() {
  if(this._update.password)  this._update.password = bcrypt.hashSync(this._update.password , 8)
   })

   
export const User = model('User', schema)