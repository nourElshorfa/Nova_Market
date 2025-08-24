import { Router } from "express";
import { addsubCategory, deletesubCategory, getsubCategories, getsubCategory, updatesubCategory } from "./subcategory.controller.js";
import { addsubCategoryValidation } from "./subcategory.validation.js";
import { validate } from "../../middleware/validate.js";
import { protectedRoutes } from "../auth/auth.controller.js";


const subCategoryRouter = Router({mergeParams : true})

subCategoryRouter.route("/")
.post(protectedRoutes,validate(addsubCategoryValidation),addsubCategory)
.get(getsubCategories)


subCategoryRouter.route("/:id")
.get(getsubCategory)
.put(validate(addsubCategoryValidation),updatesubCategory)
.delete(deletesubCategory)


export default subCategoryRouter