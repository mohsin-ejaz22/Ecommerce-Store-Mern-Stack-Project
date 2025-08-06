import Product from "../models/ProductModel.js";
import { ObjectId } from "mongodb";
import path from "path";
import fs from "fs/promises";
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  async createProduct(req, res) {
    const { productname, productprice, productdescription } = req.body;
    const file = req.files ? req.files.file : null;
    const filePath = file ? `uploads/${Date.now()}${path.extname(file.name)}`: null;

    try {
      const newProduct = new Product({
        productname,
        productprice,
        productdescription,
        file: filePath,
      });
      await newProduct.save();
      if (file) {
        await file.mv(filePath);
      }
      return res.status(201).json(newProduct);
    } catch (error) {
      if(error.name=== "ValidationError"){
        const errors=Object.values(error.errors).map(err=>({msg: err.message, path:err.path}));
        return res.status(400).json({errors});
      }
      return res.status(500).json({ error: error.message });
    }
  },

  async getProducts(req, res,db) {
    const products = await Product.find({});
    return res.json({ data: products });
  },

  async getProduct(req, res,db) {
    const productId = req.params.id;
    if (!ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  },

  async updateProduct(req, res) {
    const productId = req.params.id;
    const { productname, productprice, productdescription } = req.body;
    const file = req.files ? req.files.file : null;
    const filePath = file? `uploads/${Date.now()}${path.extname(file.name)}`: null;

    if (!ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    try {
      const existingProduct = await Product.findById(productId);
      if (!existingProduct) {
        return res.status(404).json({ message: "Product not found" });
      }

      if (file) {
        if (existingProduct.file) {
          try {
            await fs.unlink(path.join(__dirname, "..", existingProduct.file));
          } catch (err) {
            console.error("Failed to delete old file:", err);
          }
        }

        await file.mv(`${filePath}`);
        existingProduct.file = filePath;
      }

      existingProduct.productname = productname;
      existingProduct.productprice = productprice;
      existingProduct.productdescription = productdescription;

      await existingProduct.save();
      return res.status(200).json({ message: "Product updated successfully" });
    } catch (error) {
      if (error.name === "ValidationError") {
        return res.status(400).json({
          errors: Object.values(error.errors).map((err) => ({
            msg: err.message,path: err.path,
          })),
        });
      }
      return res.status(500).json({ errors: [{ msg: error.message }] });
    }
  },


  async deleteProduct(req, res,db) {
    const productId = req.params.id;
   
    const existingProduct = await Product.findById(productId);
    if (!existingProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

   
      if (existingProduct.file) {
        try {
          await fs.unlink(path.join(__dirname, "..", existingProduct.file));
        } catch (err) {
          console.error("Failed to delete old file:", err);
        }
      }


    try {

      await Product.findByIdAndDelete(productId);
      return res.status(200).json({ message: "Product deleted successfully" });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },
};
