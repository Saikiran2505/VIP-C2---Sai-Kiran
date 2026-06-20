import express from "express";
import {
  getUserCart,
  addToCart,
  updateCartQuantity,
  removeFromCart,
} from "../controllers/cartController.js";

const router = express.Router();

router.get("/:userid", getUserCart);
router.post("/add", addToCart);
router.put("/update", updateCartQuantity);
router.delete("/:id", removeFromCart);

export default router;
