import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

const DeleteProduct = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:8000/get/product/${id}`)
      .then((response) => setProduct(response.data))
      .catch((error) => console.error("Error getting product:", error));
  }, [id]);

  const handleDelete = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`http://localhost:8000/delete/product/${id}`)
          .then(() => {
            Swal.fire({
              title: "Deleted!",
              text: "Your product has been deleted successfully.",
              icon: "success",
              confirmButtonText: "OK",
            }).then(() => {
              navigate("/read-products");
            });
          })
          .catch((error) => {
            console.error("Error deleting product:", error);
            Swal.fire({
              title: "Error",
              text: "Failed to delete product. Please try again.",
              icon: "error",
              confirmButtonText: "OK",
            });
          });
      }
    });
  };

  return (
    <div className="p-5">
      <h2 className="text-2xl font-semibold mb-4">Delete Product</h2>
      {product ? (
        <div className="bg-gray-300 p-5 shadow-md rounded">
          <img
            src={`http://localhost:8000/${product.file}`}
            alt="Product"
            className="w-32 h-32 object-cover mb-2"
          />
          <h3 className="text-xl font-semibold mb-2">{product.productname}</h3>
          <p className="mb-4">Price: ${product.productprice}</p>
          <p className="mb-4">{product.productdescription}</p>

          <button
            onClick={handleDelete}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Confirm Delete
          </button>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default DeleteProduct;
