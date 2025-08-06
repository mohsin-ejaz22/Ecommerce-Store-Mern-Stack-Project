import React from 'react'
import { MdOutlineDelete } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { useCart } from './CartContext'

const ShowAddToCart = () => {
    const {cartItems,removeFromCart,clearCart} =useCart();

    let srNo=0;
    function sNumber(){
        return (srNo= srNo+1)
    }

    let totalAmount=0;

  return (
    <div className="p-5">
      <h2 className="text-2xl font-semibold mb-4">Add To Cart Products</h2>
      <div className=' flex justify-end'>
      <button onClick={()=>clearCart()} className="flex  text-xl items-center text-white my-3 p-2 bg-red-500 rounded"><MdOutlineDelete/>Clear All</button>
      </div>


      <div className="overflow-x-auto ">
        <table className="min-w-full bg-gray-300 border border-gray-300">
          <thead>
            <tr >
            <th className="py-2 px-4 border">Sno</th>
              <th className="py-2 px-4 border">Image</th>
              <th className="py-2 px-4 border">Name</th>
              <th className="py-2 px-4 border">Price</th>
              <th className="py-2 px-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
          {cartItems.map(
            (product)=>(
                (totalAmount=totalAmount+product.productprice),

                <tr  className="border text-center">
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
              
                  <td className="py-2 px-4 flex justify-center">
                    <button onClick={()=>removeFromCart(product._id)} className="text-red-500 text-4xl px-3 py-1 rounded"><MdOutlineDelete/></button>
                
                  </td>
                </tr>

            )
            )}

            <tr>
                <td colSpan={5} className='text-center py-2 px-4 border'>
                    Total Amount :<span>${totalAmount}</span>
                </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ShowAddToCart