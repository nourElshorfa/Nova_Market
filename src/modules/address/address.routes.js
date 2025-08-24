import { Router } from "express";
import { addAddress, getUserAddress, removeAddress } from "./address.controller.js";
import { allowedTo, protectedRoutes } from "../auth/auth.controller.js";



const addressRouter = Router()


addressRouter.route("/")
.get(protectedRoutes, allowedTo("user" , "admin"),  getUserAddress)
.patch(protectedRoutes, allowedTo("user") , addAddress)



addressRouter.route("/:id")
.delete(protectedRoutes, allowedTo("user" , "admin") , removeAddress)




export default addressRouter