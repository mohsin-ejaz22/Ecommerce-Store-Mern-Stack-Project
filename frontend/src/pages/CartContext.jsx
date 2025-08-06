import React, { useContext, useEffect, useState } from 'react'
import { createContext } from "react";
import Swal from 'sweetalert2';

const CartContext= createContext();

export const CartProvider = ({children}) => {

    // const [cartItems, setCartItems]=useState([]);
    const [cartItems, setCartItems]=useState(()=>{
        const savedCartItems=localStorage.getItem('cartItems');
        return savedCartItems?JSON.parse(savedCartItems):[];
    });


    const addToCart=(item)=>{
        setCartItems((prevItems)=>[...prevItems, item]);
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Product added successfully!",
        showConfirmButton: false,
        timer: 1500,
      });
    }

    const removeFromCart =(itemId)=>{
        setCartItems((prevItems)=>prevItems.filter(item =>item._id !== itemId))
    }


    const clearCart=()=>{
        setCartItems([]);
    }



    useEffect(()=>{
        localStorage.setItem('cartItems',JSON.stringify(cartItems));
    },[cartItems]);

  return (
    <CartContext.Provider
    value={{cartItems, addToCart, removeFromCart, clearCart}}
    >
    {children}

    </CartContext.Provider>
  )
}

export const useCart =()=>useContext(CartContext);
export default CartContext;
