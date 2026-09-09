const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getUserMe, updateUser } = require("../controllers/userController");
const { verifyToken } = require("../middleware/authMiddleware");

router.post("/users", registerUser);
router.post("/login", loginUser);
router.get("/user/me", verifyToken, getUserMe);
router.put("/user/update", verifyToken, updateUser);

module.exports = router;
