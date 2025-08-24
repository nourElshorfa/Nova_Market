import { Router } from "express";
import { addToWishlist, getUserWishlist, removeFromWishlist } from "./wishlist.controller.js";
import { allowedTo, protectedRoutes } from "../auth/auth.controller.js";



const wishlistRouter = Router()


wishlistRouter.route("/")
.get(protectedRoutes, allowedTo("user" , "admin"),  getUserWishlist)
.patch(protectedRoutes, allowedTo("user") , addToWishlist)
.delete(protectedRoutes, allowedTo("user") , removeFromWishlist)


// wishlistRouter.route("/:id")




export default wishlistRouter