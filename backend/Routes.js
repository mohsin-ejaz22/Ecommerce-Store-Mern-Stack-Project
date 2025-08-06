import { Router } from "express";
import ProductController from "./Controllers/ProductController.js";

const router = Router();
router.post("/create/product", ProductController.createProduct);
router.get("/get/products", ProductController.getProducts);
router.get("/get/product/:id", ProductController.getProduct);
router.put("/update/product/:id", ProductController.updateProduct);
router.delete("/delete/product/:id", ProductController.deleteProduct);
export default router;