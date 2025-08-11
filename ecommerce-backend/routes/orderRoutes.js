const express = require("express");
const Order = require("../models/order");
const router = express.Router();

// Create a new order
router.post("/", async (req, res) => {
  try {
    const { name, email, address, city, postalCode, paymentMethod, onlinePaymentOption, items, subtotal } = req.body;

    // Validate required fields
    if (!name || !email || !address || !city || !postalCode || !paymentMethod || !items || !subtotal) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Create and save the order
    const order = new Order({
      name,
      email,
      address,
      city,
      postalCode,
      paymentMethod,
      onlinePaymentOption,
      items,
      subtotal,
    });

    await order.save();
    res.status(201).json({ message: "Order created successfully", order });
  } catch (error) {
    res.status(500).json({ message: "Failed to create order", error });
  }
});

// Retrieve all orders (optional, for admin panel)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find();
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders", error });
  }
});

module.exports = router;
