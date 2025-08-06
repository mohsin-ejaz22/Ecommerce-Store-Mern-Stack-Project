import mongoose from "mongoose";

// Define the Product schema
const productSchema = new mongoose.Schema({
  productname: {
    type: String,
    required: [true, "Product name is required!"],
    minlength: [3, "Product name must be at least 3 characters long"],
    maxlength: [30, "Product name must be less than 50 characters long"],

  },
  productprice: {
    type: Number,
    required: [true, "Product price is required!"],
  },
  productdescription: {
    type: String,
    required: [true, "Product description is required!"],
    minlength: [7, "Description must be at least 10 characters long"],
  },
  file: {
    type: String,
    required: [true, "File is required!"],
  },
});

const Product = mongoose.model("Product", productSchema);
export default Product;
