import { model, Schema, Types } from "mongoose";


const schema = new Schema({

    title : {
        type: String,
        required: true
    } , 
    slug: {
        type: String,
        lowercase: true,
        // required: true
    },
    desc: {
        type: String,
        required: true , 
        minlength: [3, 'Too short product description'],
        maxlength: [200, 'Too long product description']
    } , 
    price: {
        type: Number,
        required: true,
        min: 0
    } , 
    stock : {
        type: Number,
        min: 0,
        required: true
    } , 
    sold : Number , 
    priceAfterDiscount : {
        type: Number,
        min: 0
    } , 
    imgCover: String , 
    images : [String] ,

    category: {
    type: Types.ObjectId,
    ref: 'Category',
    // required: true
    },

    subCategory: {
        type: Types.ObjectId,
        ref: 'SubCategory',
        // required: true
    },

    brand: {
        type: Types.ObjectId,
        ref: 'Brand',
        // required: true
    },
    rateAvg: Number , 
    rateQuantity: Number ,

} ,  {versionKey: false , 
    timestamps: true
     , 
    toJSON: { virtuals: true }, toObject: { virtuals: true } , 
    id : false
    
})


schema.virtual('Reviews', {
    ref: 'Review',
    localField: '_id',
    foreignField: 'product'
  });

schema.pre("findOne", function(){
    this.populate("Reviews" , "comment rating _id")
})


schema.post("init" , function(doc){
 if(doc.imgCover)   doc.imgCover =  process.env.BASE_URL + `products/` + doc.imgCover 
  if(doc.images) doc.images = doc.images.map(img => process.env.BASE_URL + `products/` + img)
})

export const Product = model('Product', schema)
