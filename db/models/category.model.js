import { model, Schema } from "mongoose";


const schema = new Schema({

    name : String, 
    slug: {
        type: String,
        lowercase: true,
        required: true
    },
    img : String

} , {versionKey: false , timestamps: true})

schema.post("init" , function(doc){
 if(doc.img)  doc.img = process.env.BASE_URL + `categories/` + doc.img 
})

export const Category = model('Category', schema)