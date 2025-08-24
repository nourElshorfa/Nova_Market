import { Router } from "express";
import { addBrand, deleteBrand, getBrand, getBrands, updateBrand } from "./brands.controller.js";
import { uploadSingleFile } from "../../fileupload/fileupload.js";


const brandsRouter = Router()


brandsRouter.route("/")
.post(uploadSingleFile("logo" , "brands") ,addBrand)
.get(getBrands)


brandsRouter.route("/:id")
.get(getBrand)
.put( uploadSingleFile("logo" , "brands") ,updateBrand)
.delete(deleteBrand)



export default brandsRouter