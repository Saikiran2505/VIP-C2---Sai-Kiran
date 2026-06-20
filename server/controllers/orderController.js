import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import User from "../models/User.js";

// @desc    Create new orders from cart
// @route   POST /api/orders
export const createOrder = async (req, res) => {
  try {
    const { userId, name, email, mobile, address, pincode, paymentMethod } = req.body;

    if (!userId || !name || !email || !mobile || !address || !pincode || !paymentMethod) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findById(userId);
    if (user && user.usertype === "admin") {
      return res.status(403).json({ message: "Admin users are not allowed to shop" });
    }

    // Get user's cart items
    const cartItems = await Cart.find({ userId });

    if (cartItems.length === 0) {
      return res.status(400).json({ message: "No items in cart" });
    }

    // Build order objects
    const orderItems = cartItems.map((item) => ({
      userId,
      name,
      email,
      mobile,
      address,
      pincode,
      title: item.title,
      description: item.description,
      mainImg: item.mainImg,
      size: item.size,
      quantity: item.quantity,
      price: item.price,
      discount: item.discount,
      paymentMethod,
      deliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Approx 7 days
    }));

    // Save orders
    await Order.insertMany(orderItems);

    // Clear cart
    await Cart.deleteMany({ userId });

    res.status(201).json({ message: "Order placed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user orders
// @route   GET /api/orders/:userid
export const getUserOrders = async (req, res) => {
  try {
    const user = await User.findById(req.params.userid);
    if (user && user.usertype === "admin") {
      return res.status(403).json({ message: "Admin users are not allowed to shop" });
    }

    const orders = await Order.find({ userId: req.params.userid }).sort({ orderDate: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel order
// @route   PUT /api/orders/:id/cancel
export const cancelOrder = async (req, res) => {
  try {
    const { cancellationReason } = req.body;
    if (!cancellationReason) {
      return res.status(400).json({ message: "Cancellation reason is required" });
    }

    const order = await Order.findById(req.params.id);

    if (order) {
      if (order.orderStatus === "Cancelled") {
        return res.status(400).json({ message: "Order is already cancelled" });
      }

      order.orderStatus = "Cancelled";
      order.cancellationReason = cancellationReason;
      await order.save();
      res.json(order);
    } else {
      res.status(404).json({ message: "Order not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
