import { model, Schema, Types } from "mongoose";


const schema = new Schema({

    comment: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
       min:0 ,
       max:5,
       default: 3
    },
    product: {
        type: Types.ObjectId,
        ref: 'Product',
        required: true
    } , 
   user: {
        type: Types.ObjectId,
        ref: 'User',
        required: true
    }
// ,
//     role: {
//         type: String,
//         enum: ['user', 'admin'],
//         default: 'user', 
//         required: true
//     }

} , {versionKey: false , timestamps: false})


// schema.pre(/^find/, function(){
//     this.populate('product', 'title -_id')
//     this.populate('user' , 'name -_id')
    
// })

export const Review = model('Review', schema)