import { Router } from "express";
import categoryController from "../controllers/categoryController.js";
const router = Router();

router.post("/category", categoryController.createCotegory);
router.get("/getCotegory", categoryController.getCotegory);

export default router;
