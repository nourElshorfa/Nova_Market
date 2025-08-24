import { model, Schema, version } from "mongoose";


const schema = new Schema({

    name : String, 
    slug: {
        type: String,
        lowercase: true,
        required: true
    },
    logo : String    

} , {versionKey: false , timestamps: true})

schema.post("init" , function(doc){
  if(doc.logo) doc.logo = process.env.BASE_URL + `brands/` + doc.logo 
})  

export const Brand = model('Brand', schema)