import { Router } from "express";
import { allowedTo, protectedRoutes } from "../auth/auth.controller.js";
import { getAllOrders, getUserOrders } from "./order.controller.js";



const orderRouter = Router()


orderRouter.route("/")
.get(protectedRoutes, allowedTo("admin") , getAllOrders)
.get(protectedRoutes, allowedTo("user") , getUserOrders)



orderRouter.route("/:id")





export default orderRouter