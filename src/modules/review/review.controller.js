

import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"
import {  getSingleItem } from "../handlers/refactor.js"
import { ApiFeature } from "../../utils/apiFeature.js"
import { Review } from "../../../db/models/review.model.js"


const addReview = catchError(async(req , res , next)=> {
 
    req.body.user = req.user._id;   

    let isExist = await Review.findOne({user : req.user._id , product : req.body.product})

    if (isExist) return  next(new AppError("You already reviewed this product" , 409))
    
    let review = new Review(req.body)
      await review.save()
    res.json({message : "Review added successfully" , review})
})

const getReviews = async (req , res , next)=> {

 let review = await Review.find()   
}
const getReview = getSingleItem(Review)


const deleteReview = catchError(async(req , res , next)=> {

    let review = await Review.findOneAndDelete({_id : req.params.id , user : req.user._id})
    review || next(new AppError("Review not found" , 404))
    !review || res.json({message : "Review deleted successfully" , review})
}
)


const updateReview = catchError(async(req , res , next)=> {


    let review = await Review.findOneAndUpdate({_id : req.params.id , user : req.user._id}, req.body , {new : true})
    review || next(new AppError("Review not found" , 404))
    !review || res.json({message : "Review updated successfully" , review})
}
)





export {
    addReview , getReviews , getReview , deleteReview , updateReview
}