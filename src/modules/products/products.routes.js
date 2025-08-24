import { Router } from "express";
import { addProduct, deleteProduct, getProduct, getProducts, updateProduct } from "./products.controller.js";
import { uploadMultipleFiles } from "../../fileupload/fileupload.js";


const productsRouter = Router()


productsRouter.route("/")
.post(uploadMultipleFiles([{ name: 'imgCover', maxCount: 1 }, { name: 'images', maxCount: 8 }], "products") , addProduct)
.get(getProducts)


productsRouter.route("/:id")
.get(getProduct)
.put( uploadMultipleFiles([{ name: 'imgCover', maxCount: 1 }, { name: 'images', maxCount: 8 }], "products") ,updateProduct)
.delete(deleteProduct)



export default productsRouter