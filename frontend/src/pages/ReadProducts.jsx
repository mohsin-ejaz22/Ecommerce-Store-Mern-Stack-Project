import { useEffect, useState,useContext  } from "react";
import { Link } from "react-router-dom";
import { AiOutlineEdit } from "react-icons/ai";
import { MdOutlineDelete } from "react-icons/md";
import axios from "axios";
import { UserContext } from "../components/ContextApi/UserContext";
const ReadProducts = () => {
  const  {user}  = useContext (UserContext);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/get/products")
      .then(response => setProducts(response.data.data))
      .catch(error => console.error("Error fetching products:", error));
  }, []);


  let srNo=0;
  function sNumber(){
      return (srNo= srNo+1)
  }

  return (
    <div className="p-5">
    {/* <p>{user}</p> */}
      <h2 className="text-2xl font-semibold mb-4">View Products</h2>
      <div className="overflow-x-auto ">
        <table className="min-w-full bg-gray-300 border border-gray-300">
          <thead>
            <tr >
            <th className="py-2 px-4 border">Sno</th>
              <th className="py-2 px-4 border">Image</th>
              <th className="py-2 px-4 border">Name</th>
              <th className="py-2 px-4 border">Price</th>
              <th className="py-2 px-4 border">Description</th>
              <th className="py-2 px-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
        
            {products.map(product => (
                <tr key={product._id} className="border text-center">
                                <td className="py-2 px-4 border">{sNumber()}</td>
                  <td className="py-2 px-4 border">
                    <img 
                      src={`http://localhost:8000/${product.file}`}
                      alt="Product" 
                      className="w-16 h-16 object-cover mx-auto rounded"
                    />
                  </td>
                  <td className="py-2 px-4 border">{product.productname}</td>
                  <td className="py-2 px-4 border">${product.productprice}</td>
                  <td className="py-2 px-4 border">{product.productdescription}</td>
                  <td className="py-2 px-4 flex justify-center">
                    <Link to={`/edit-product/${product._id}`} className=" text-sky-800 text-4xl  px-3 py-1 rounded "><AiOutlineEdit/></Link>
                    <Link to={`/delete-product/${product._id}`} className="text-red-500 text-4xl px-3 py-1 rounded"><MdOutlineDelete/></Link>
                  </td>
                </tr>
              ))
          }
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReadProducts;
