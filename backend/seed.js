const mongoose = require("mongoose");
require("dotenv").config();
const Product = require("./models/Product");

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Product.deleteMany({});
  await Product.insertMany([
    {
      name: "Premium Wireless Headphones",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
      description: "High quality wireless headphones.",
      brand: "AudioTech",
      category: "Electronics",
      price: 199.99,
      countInStock: 10,
      rating: 4.5,
      numReviews: 12
    },
    {
      name: "Mechanical Gaming Keyboard",
      image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80",
      description: "RGB Mechanical Keyboard.",
      brand: "GamePro",
      category: "Electronics",
      price: 129.99,
      countInStock: 5,
      rating: 4.8,
      numReviews: 8
    },
    {
      name: "Smart Watch Series 5",
      image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80",
      description: "Smart watch with health tracking.",
      brand: "TechWear",
      category: "Electronics",
      price: 299.99,
      countInStock: 0,
      rating: 4.2,
      numReviews: 5
    }
  ]);
  console.log("Seeded");
  process.exit();
}).catch(err => {
  console.log(err);
  process.exit(1);
});
