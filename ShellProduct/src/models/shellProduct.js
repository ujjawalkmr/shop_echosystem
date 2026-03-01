const mongoose = require("mongoose");


const shellProductShema = new mongoose.Schema({
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // who is selling
  name: { type: String, required: [true, "Product name is required"] },
  description: { type: String, required: [true, "Description is required"] },
  category: { type: String, required: [true, "Category is required"] },
  subCategory: { type: String },
  price: { type: Number, required: [true, "Price is required"] },
  discountPrice: { type: Number },
  stock: { type: Number, required: [true, "Stock quantity is required"] },
  images: [{ type: String }],
  rating: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  tags: [{ type: String }],
  sku: { type: String, unique: true },                                        // Stock Keeping Unit
}, { timestamps: true });


module.exports = mongoose.model("ShellProduct", shellProductShema);