import { Router } from "express";
import categoryRouter from "../routers/category.route.js";
import productRouter from "../routers/product.route.js";
import adminRouter from './admin.route.js'

const router = Router();

router.use("/admin", adminRouter)
router.use("/category", categoryRouter);
router.use("/products", productRouter);

export default router