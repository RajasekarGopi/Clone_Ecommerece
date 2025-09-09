import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../context/Authcontext'
import { FaPlus } from 'react-icons/fa';
import { FaMinus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'

function Cart() {
    const { cart, removeCart,decrease,increase,updateQty,placeOrder } = useContext(AuthContext)
    const navigate = useNavigate();
    console.log(cart) 
  
    const handlePlaceOrder = async () => {
      const res = await placeOrder();
      if (res) navigate('/orders');
    }
  return (
    <div className="container mx-auto p-6">
  <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8">Your Cart</h1>

  {cart.length === 0 ? (
    <div className="text-center bg-white p-10 rounded-xl shadow-lg">
      <p className="text-xl text-gray-600 mb-6">🛒 Your cart is empty</p>
      <button
        onClick={() => navigate('/product')}
        className="bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-medium px-6 py-3 rounded-lg shadow-md transition duration-300"
      >
        Add Products
      </button>
    </div>
  ) : (
        <div className="grid gap-4">
         {cart.map((item, index) => {
 return (
  <div
    key={item._id || index}
    className="border rounded-xl p-4 shadow-md bg-white hover:shadow-lg transition-shadow duration-200"
  >
    <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4">
      <div className="flex items-center gap-4 flex-1">
        <img
          src={
            item.image_url
              ? `http://localhost:6050${item.image_url}`
              : 'https://via.placeholder.com/300x200?text=No+Image'
          }
          alt={item.title}
          className="w-24 h-24 object-cover rounded-lg border"
        />
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-gray-800">
            {item.title || 'No Title'}
          </h3>
          <p className="text-green-600 text-xl font-bold">
            ₹{item.price !== undefined ? item.price : '0.00'}
          </p>
          <p className="text-sm text-gray-500 font-medium">{item.brand || 'Unknown Brand'}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => decrease(item._id)}
          className="p-2 bg-red-100 hover:bg-red-200 rounded text-red-600"
        >
          <FaMinus />
        </button>

        <input
          type="number"
          min={1}
          step={1}
          value={item.qty || 1}
          onChange={(e) => updateQty(item._id, e.target.value)}
          className="w-16 text-center border border-gray-300 rounded text-lg font-semibold"
        />

        <button
          onClick={() => increase(item._id)}
          className="p-2 bg-green-100 hover:bg-green-200 rounded text-green-600"
        >
          <FaPlus />
        </button>
      </div>
      <div className="mt-4 sm:mt-0">
        <button
          onClick={() => removeCart(item._id)}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition"
        >
          Remove
        </button>
      </div>
    </div>
  </div>
);
})}

          
          <div className="mt-6 text-center">
            <p className="text-xl font-semibold">
              Total Items: {cart.length}
            </p>
            <p className="text-2xl font-bold text-green-600">
              Total Price: ₹{cart.reduce((total, item) => total + (item.price || 0) * (item.qty || 1), 0)}
            </p>
           
          </div>
          <div className='text-end'>
             <button onClick={handlePlaceOrder} className='bg-yellow-300 w-50 p-5 rounded-b-lg  '>Place Order</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
