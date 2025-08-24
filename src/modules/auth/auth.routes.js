import { Router } from "express";
import { changePassword, signin, signup } from "./auth.controller.js";
import { checkEmail } from "../../middleware/checkEmail.js";




const authRouter = Router()




authRouter.post("/signup", checkEmail , signup)

authRouter.post("/signin" , signin)
authRouter.patch("/change-password" , changePassword)





export default authRouter