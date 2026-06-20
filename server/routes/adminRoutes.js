import express from "express";
import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import Admin from "../models/Admin.js";
import { seedDatabase } from "../config/seeder.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc    Reseed products database
// @route   GET & POST /api/admin/reseed
router.route("/reseed")
  .get(protect, admin, async (req, res) => {
    try {
      await seedDatabase();
      res.json({ message: "Database reseeded successfully!" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  })
  .post(protect, admin, async (req, res) => {
    try {
      await seedDatabase();
      res.json({ message: "Database reseeded successfully!" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
router.get("/stats", protect, admin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({});
    const totalProducts = await Product.countDocuments({});
    const totalOrders = await Order.countDocuments({});
    
    // Fetch the first Admin document for the banner
    let adminConfig = await Admin.findOne({});
    let bannerUrl = "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&q=80"; // Default high quality banner
    if (adminConfig && adminConfig.banner && adminConfig.banner.length > 0) {
      bannerUrl = adminConfig.banner[0];
    }
    
    res.json({
      totalUsers,
      totalProducts,
      totalOrders,
      bannerUrl
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all users
// @route   GET /api/admin/users
router.get("/users", protect, admin, async (req, res) => {
  try {
    const users = await User.find({}).select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all orders
// @route   GET /api/admin/orders
router.get("/orders", protect, admin, async (req, res) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update order status
// @route   PUT /api/admin/orders/:id/status
router.put("/orders/:id/status", protect, admin, async (req, res) => {
  try {
    const { orderStatus } = req.body;
    if (!orderStatus) {
      return res.status(400).json({ message: "Order status is required" });
    }
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    order.orderStatus = orderStatus;
    await order.save();
    res.json({ message: "Order status updated successfully", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get banner
// @route   GET /api/admin/banner
router.get("/banner", async (req, res) => {
  try {
    const adminConfig = await Admin.findOne({});
    let bannerUrl = "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&q=80"; // Default high quality banner
    if (adminConfig && adminConfig.banner && adminConfig.banner.length > 0) {
      bannerUrl = adminConfig.banner[0];
    }
    res.json({ bannerUrl });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update banner url
// @route   POST /api/admin/banner
router.post("/banner", protect, admin, async (req, res) => {
  try {
    const { bannerUrl } = req.body;
    if (!bannerUrl) {
      return res.status(400).json({ message: "Banner URL is required" });
    }

    let adminConfig = await Admin.findOne({});
    if (!adminConfig) {
      adminConfig = new Admin({
        banner: [bannerUrl]
      });
    } else {
      adminConfig.banner = [bannerUrl];
    }

    await adminConfig.save();
    res.json({ bannerUrl, message: "Banner updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
