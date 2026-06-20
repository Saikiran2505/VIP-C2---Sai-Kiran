import Cart from "../models/Cart.js";
import User from "../models/User.js";

// @desc    Get user cart
// @route   GET /api/cart/:userid
export const getUserCart = async (req, res) => {
  try {
    const user = await User.findById(req.params.userid);
    if (user && user.usertype === "admin") {
      return res.status(403).json({ message: "Admin users are not allowed to shop" });
    }

    const cartItems = await Cart.find({ userId: req.params.userid });
    res.json(cartItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart/add
export const addToCart = async (req, res) => {
  try {
    const { userId, title, description, mainImg, size, quantity, price, discount } = req.body;
    
    const user = await User.findById(userId);
    if (user && user.usertype === "admin") {
      return res.status(403).json({ message: "Admin users are not allowed to shop" });
    }

    // Check if item exists in user's cart
    const existingItem = await Cart.findOne({ userId, title, size });
    if (existingItem) {
      existingItem.quantity += Number(quantity);
      await existingItem.save();
      return res.status(200).json(existingItem);
    }
    
    const cartItem = new Cart({
      userId, title, description, mainImg, size, quantity, price, discount
    });
    
    const savedItem = await cartItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/update
export const updateCartQuantity = async (req, res) => {
  try {
    const { id, quantity } = req.body; 
    
    const cartItem = await Cart.findById(id);
    if (cartItem) {
      cartItem.quantity = Number(quantity);
      const updatedItem = await cartItem.save();
      res.json(updatedItem);
    } else {
      res.status(404).json({ message: "Cart item not found" });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
export const removeFromCart = async (req, res) => {
  try {
    const cartItem = await Cart.findById(req.params.id);
    if (cartItem) {
      await Cart.deleteOne({ _id: cartItem._id });
      res.json({ message: "Item removed from cart" });
    } else {
      res.status(404).json({ message: "Cart item not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
