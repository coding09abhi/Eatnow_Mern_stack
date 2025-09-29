const express = require("express");
const { placeOrder, getOrders, deleteOrder } = require("../controllers/orderController"); // Import order controller
const router = express.Router();

// ✅ Place a new order
router.post("/", placeOrder);

// ✅ Get user orders
router.get("/", getOrders);

// ✅ Delete an order
router.delete("/:orderId", deleteOrder);

module.exports = router;
