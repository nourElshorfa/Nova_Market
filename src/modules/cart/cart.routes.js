import { Router } from "express";
import { addToCart, applyCoupon, clearCart, getUserCart, removeItem, updateQuantity } from "./cart.controller.js";
import { allowedTo, protectedRoutes } from "../auth/auth.controller.js";



const cartRouter = Router()


cartRouter.route("/")
.post(protectedRoutes, allowedTo("user" , "admin"),  addToCart  )
.get(protectedRoutes, allowedTo("user" , "admin"),  getUserCart  )
.delete(protectedRoutes, allowedTo("user" , "admin"),  clearCart  )


cartRouter.route("/:id")
.patch(protectedRoutes, allowedTo("user" , "admin"),  updateQuantity  )
.delete(protectedRoutes, allowedTo("user" , "admin"),  removeItem  )

cartRouter.post("/applyCoupon" , protectedRoutes, allowedTo("user"),  applyCoupon  )



export default cartRouter