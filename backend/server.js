const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const User = require("./models/User");
require("dotenv").config();
const jwt = require("jsonwebtoken");

const app = express()
app.use(express.json());
app.use(cors());

app.get("/", (req, res) =>{
res.send("API is running");
});

// Routes
app.use("/api", require("./routes/userRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

// Error handling middleware (placeholder for robustness)
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected ✅"))
.catch((err) => console.log(err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});