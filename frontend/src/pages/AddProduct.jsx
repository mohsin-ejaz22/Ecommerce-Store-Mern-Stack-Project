import { useState } from "react";
import Swal from "sweetalert2";
import axios from "axios";

const AddProduct = () => {
  const [formData, setFormData] = useState({
    productname: "",
    productprice: "",
    productdescription: "",
    file: null,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      file: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const data = new FormData();
    data.append("productname", formData.productname);
    data.append("productprice", formData.productprice);
    data.append("productdescription", formData.productdescription);
    data.append("file", formData.file);

    try {
      await axios.post("http://localhost:8000/create/product",{
        headers: {
          'Authorization': token
        } ,data});
      setErrors({});
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Product added successfully!",
        showConfirmButton: false,
        timer: 1500,
      });
      
      // Reset form
      setFormData({
        productname: "",
        productprice: "",
        productdescription: "",
        file: null,
      });
    } catch (error) {
      if (error.response&&
        error.response.data&&
        error.response.data.errors) {
        const backendErrors = {};
        error.response.data.errors.forEach((err) => {
          backendErrors[err.path] = err.msg;
        });
        setErrors(backendErrors);
      } else {
        Swal.fire({
          icon: "error",
          title: "Server Error",
          text: "Something went wrong. Please try again later.",
        });
      }
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-gray-300 p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700">Product Name:</label>
          <input type="text" id="productname" className="w-full p-2 border rounded" value={formData.productname} onChange={handleChange}  />
          {errors.productname && <p className="text-red-500">{errors.productname}</p>}
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Product Price:</label>
          <input type="number" id="productprice" className="w-full p-2 border rounded" value={formData.productprice} onChange={handleChange}  />
          {errors.productprice && <p className="text-red-500">{errors.productprice}</p>}
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Product Description:</label>
          <textarea id="productdescription" className="w-full p-2 border rounded" value={formData.productdescription} onChange={handleChange} ></textarea>
          {errors.productdescription && <p className="text-red-500">{errors.productdescription}</p>}
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Product Image:</label>
          <input type="file" className="w-full p-2 border rounded" onChange={handleFileChange}  />
        </div>
        <button type="submit" className="w-full bg-blue-400 text-white p-2 rounded hover:bg-blue-600">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
