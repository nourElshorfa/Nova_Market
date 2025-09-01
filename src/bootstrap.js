
import addressRouter from "./modules/address/address.routes.js"
import authRouter from "./modules/auth/auth.routes.js"
import brandsRouter from "./modules/brands/brands.routes.js"
import cartRouter from "./modules/cart/cart.routes.js"
import categoryRouter from "./modules/category/category.routes.js"
import couponRouter from "./modules/coupon/coupon.routes.js"
import productsRouter from "./modules/products/products.routes.js"
import reviewRouter from "./modules/review/review.routes.js"
import subCategoryRouter from "./modules/subcategory/subcategory.routes.js"
import usersRouter from "./modules/user/user.routes.js"
import wishlistRouter from "./modules/wishlist/wishlist.routes.js"
import orderRouter from "./modules/order/order.routes.js"


export const bootstrap = (app)=> {

    app.use("/api/categories" , categoryRouter)
    app.use("/api/brands" , brandsRouter)
    app.use("/api/subcategories" , subCategoryRouter)
    app.use("/api/products" , productsRouter)
    app.use("/api/users" , usersRouter) 
    app.use("/api/auth/" , authRouter)
    app.use("/api/reviews" , reviewRouter)
    app.use("/api/wishlist" , wishlistRouter)
    app.use("/api/address" , addressRouter)
    app.use("/api/coupons" , couponRouter)
    app.use("/api/cart" , cartRouter)
    app.use("/api/orders", orderRouter)
}

