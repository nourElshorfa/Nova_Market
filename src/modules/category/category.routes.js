import { Router } from "express";
import { addCategory, deleteCategory, getCategories, getCategory, updateCategory } from "./category.controller.js";
import { uploadSingleFile } from "../../fileupload/fileupload.js";
import { validate } from "../../middleware/validate.js";
import { addCategoryValidation } from "./category.validation.js";
import subCategoryRouter from "../subcategory/subcategory.routes.js";
import { allowedTo, protectedRoutes } from "../auth/auth.controller.js";



const categoryRouter = Router()


categoryRouter.route("/")
.post(protectedRoutes , allowedTo("user , admin" , "mgr")  , uploadSingleFile("img" , "categories") , validate(addCategoryValidation) , addCategory)
.get(getCategories)

categoryRouter.use("/:category/subcategories" , subCategoryRouter)

categoryRouter.route("/:id")
.get(getCategory)
.put(protectedRoutes , allowedTo("user" , "admin") ,uploadSingleFile("img" , "categories") , updateCategory)
.delete(protectedRoutes , allowedTo("admin") ,deleteCategory)



export default categoryRouter