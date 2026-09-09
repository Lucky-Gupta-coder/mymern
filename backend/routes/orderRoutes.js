const express = require("express");
const router = express.Router();
const { addOrderItems, getOrderById, getMyOrders } = require("../controllers/orderController");
const { verifyToken } = require("../middleware/authMiddleware");

router.post("/", verifyToken, addOrderItems);
router.get("/myorders", verifyToken, getMyOrders);
router.get("/:id", verifyToken, getOrderById);

module.exports = router;
