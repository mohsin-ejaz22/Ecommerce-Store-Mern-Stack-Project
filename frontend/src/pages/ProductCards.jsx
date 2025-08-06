import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "./CartContext";

const ProductCards = () => {
  const [products, setProducts] = useState([]);
  const {addToCart} =useCart();

  useEffect(() => {
    axios.get("http://localhost:8000/get/products")
      .then(response => setProducts(response.data.data))
      .catch(error => console.error("Error fetching products:", error));
  }, []);

  return (
    <div className="p-5">
      <h2 className="text-2xl font-semibold mb-4 text-center">Product Cards</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ">
        {products.map(product => (
          <div key={product._id} className="bg-gray-300 shadow-lg rounded-lg p-5 flex flex-col items-center">
         
            <img 
              src={`http://localhost:8000/${product.file}`} 
              alt={product.productname} 
              className="w-40 h-40 object-cover rounded-lg"
            />

            
            <h3 className="text-xl font-semibold mt-3">{product.productname}</h3>

            <p className="text-gray-500 text-center mt-2">{product.productdescription}</p>

         
            <p className="text-lg font-semibold text-green-600 mt-2">${product.productprice}</p>


            <button onClick={()=>{addToCart(product)}} className="bg-blue-400 text-white px-4 py-2 rounded mt-4 hover:bg-blue-600">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCards;
