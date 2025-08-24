import { Router } from "express";
import { addReview, deleteReview, getReview, getReviews, updateReview } from "./review.controller.js";
import { allowedTo, protectedRoutes } from "../auth/auth.controller.js";
import { addReviewValidation } from "./review.validation.js";
import { validate } from "../../middleware/validate.js";





const reviewRouter = Router()

// reviewRouter.use(protectedRoutes)
reviewRouter.route("/")
.post(protectedRoutes, allowedTo("user") , validate(addReviewValidation) , addReview)
.get(getReviews)


reviewRouter.route("/:id")
.get(getReview)
.put(protectedRoutes, allowedTo("user") , updateReview)
.delete(protectedRoutes, allowedTo("user" , "admin") , deleteReview)



export default reviewRouter