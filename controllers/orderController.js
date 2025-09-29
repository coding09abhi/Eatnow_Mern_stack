const Order = require("../models/order");

// ✅ Place a new order
const placeOrder = async (req, res) => {
    try {
        const { name, userId } = req.body; // Make sure frontend sends userId
        const newOrder = new Order({ userId, name });
        await newOrder.save();
        res.status(201).json({ message: "Order placed successfully!", order: newOrder });
    } catch (error) {
        res.status(500).json({ message: "Error placing order", error });
    }
};

// ✅ Get user orders
const getOrders = async (req, res) => {
    try {
        const { userId } = req.query; // Ensure frontend sends userId
        const orders = await Order.find({ userId });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: "Error fetching orders", error });
    }
};

// ✅ Delete an order
const deleteOrder = async (req, res) => {
    try {
        await Order.findByIdAndDelete(req.params.orderId);
        res.status(200).json({ message: "Order deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting order", error });
    }
};

module.exports = { placeOrder, getOrders, deleteOrder };
