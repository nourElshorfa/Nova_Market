import { Router } from "express";
import { allowedTo, protectedRoutes } from "../auth/auth.controller.js";
import { checkOutSession, createCashOrder, getAllOrders, getUserOrders } from "./order.controller.js";

const orderRouter = Router()


orderRouter.route("/")
.get(protectedRoutes, allowedTo("user", "admin") , getUserOrders)

orderRouter.route("/all")
.get(protectedRoutes, allowedTo("admin") , getAllOrders)



orderRouter.route("/:id")
.post(protectedRoutes, allowedTo("user") , createCashOrder )


orderRouter.post("/checkout/:id" , protectedRoutes , allowedTo("user") , checkOutSession )


export default orderRouter