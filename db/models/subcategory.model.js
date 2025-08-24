import { model, Schema, Types } from "mongoose";


const schema = new Schema({

    title : {
        type: String,
        required: true
    } , 
    slug: {
        type: String,
        lowercase: true,
        required: true
    },
    category: {
        type: Types.ObjectId,
        ref: 'Category',
        required: true
    }

} , {versionKey: false , timestamps: true})

export const SubCategory = model('SubCategory', schema)