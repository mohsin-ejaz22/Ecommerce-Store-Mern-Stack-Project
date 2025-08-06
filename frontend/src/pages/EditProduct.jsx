import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    productname: "",
    productprice: "",
    productdescription: "",
    file: null,
  });

  const [previewImage, setPreviewImage] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    axios
      .get(`http://localhost:8000/get/product/${id}`)
      .then((response) => {
        const { productname, productprice, productdescription, file } = response.data;
        setFormData({ productname, productprice, productdescription, file: null });

        if (file) {
          setPreviewImage(`http://localhost:8000/${file}`);
        }
      })
      .catch((error) => console.error("Error getting product:", error));
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prevData) => ({
        ...prevData,
        file: file,
      }));
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const updateProduct = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("productname", formData.productname);
    data.append("productprice", formData.productprice);
    data.append("productdescription", formData.productdescription);

    if (formData.file) {
      data.append("file", formData.file);
    }

    try {
      await axios.put(`http://localhost:8000/update/product/${id}`, data, {
      });

      Swal.fire({
        title: "Do you want to save the changes?",
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: "Save",
        denyButtonText: "Don't save",
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire("Saved!", "", "success").then(() => {
            navigate("/products");
          });
        } else if (result.isDenied) {
          Swal.fire("Changes are not saved", "", "info");
        }
      });
    } catch (error) {
      if (error.response?.data?.errors) {
        const backendErrors = {};
        error.response.data.errors.forEach((err) => {
          backendErrors[err.path] = err.msg;
        });
        setErrors(backendErrors);
      } else {
        console.error("Error updating product:", error);
      }
      Swal.fire({
        title: "Error",
        text: "Failed to update product. Please try again.",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  return (
    <div className="p-5">
      <h2 className="text-2xl font-semibold mb-4">Edit Product</h2>
      <form onSubmit={updateProduct} className="bg-gray-300 p-5 shadow-md rounded">
        <div className="mb-4">
          <label className="block mb-2">Product Name</label>
          <input
            type="text"
            id="productname"
            value={formData.productname}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.productname && <p className="text-red-500">{errors.productname}</p>}
        </div>

        <div className="mb-4">
          <label className="block mb-2">Price</label>
          <input
            type="number"
            id="productprice"
            value={formData.productprice}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.productprice && <p className="text-red-500">{errors.productprice}</p>}
        </div>

        <div className="mb-4">
          <label className="block mb-2">Description</label>
          <textarea
            id="productdescription"
            value={formData.productdescription}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          ></textarea>
          {errors.productdescription && <p className="text-red-500">{errors.productdescription}</p>}
        </div>

        <div className="mb-4">
          <label className="block mb-2">Product Image</label>
          {previewImage && <img src={previewImage} alt="Product" className="w-32 h-32 object-cover mb-2 rounded" />}
          <input type="file" accept="image/*" onChange={handleFileChange} className="w-full p-2 border rounded" />
        </div>

        <button type="submit" className="bg-orange-500 text-white px-4 py-2 rounded">
          Update Product
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
