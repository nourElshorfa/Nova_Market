import { Router } from "express";
import {  addUser, deleteUser, getUser, getUsers, updateUser, } from "./user.controller.js";
import { checkEmail } from "../../middleware/checkEmail.js";





const userRouter = Router()


userRouter.route("/")
.post(checkEmail,addUser)
.get(getUsers)


userRouter.route("/:id")
.get(getUser)
.put(updateUser)
.delete(deleteUser)



export default userRouter