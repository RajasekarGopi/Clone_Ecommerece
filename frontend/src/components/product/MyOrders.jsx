import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/Authcontext';
import { AiOutlineStar } from 'react-icons/ai';
import { useNavigate } from 'react-router-dom';

function MyOrders() {
  const { orders, orderProducts, cancelOrder } = useContext(AuthContext);
  const [ordered, setOrdered] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchOrders() {
      const data = await orderProducts();
      setOrdered(data);
      console.log(data);
    }
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-neutral-200 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Your Orders</h1>
          <p className="text-neutral-600">Track and manage your order history</p>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-neutral-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-neutral-800 mb-3">No Orders Yet</h2>
              <p className="text-lg text-neutral-600 mb-8">Your order history is empty. Start shopping to see your orders here!</p>
              <button
                onClick={() => navigate('/product')}
                className="btn-primary px-8 py-3 text-lg"
              >
                Start Shopping
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-2xl shadow-lg border border-neutral-300 overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
               
                <div className="bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h2 className="text-xl font-semibold text-white">
                      Order #{order._id.slice(-8).toUpperCase()}
                    </h2>
                    <div className="flex items-center space-x-4 text-white text-sm">
                      <span className="bg-white/20 px-3 py-1 rounded-full">
                        {new Date().toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                
                <div className="p-6">

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                    {order.cartItems.map((item) => (
                      <div
                        key={item._id}
                        className="bg-neutral-200 rounded-xl border border-neutral-300 hover:border-primary-500 transition-all duration-300 p-4 group"
                      >
                        <div className="relative overflow-hidden rounded-lg mb-4">
                          <img
                            src={item.image_url ? `http://localhost:6050${item.image_url}` : 'https://via.placeholder.com/300x200?text=No+Image'}
               
                            alt={item.title}
                            className="w-full h-32 object-contain group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="space-y-2">
                          <h3 className="font-semibold text-neutral-900 text-sm leading-tight line-clamp-2">
                            {item.title}
                          </h3>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-xs text-primary-500">
                              <AiOutlineStar className="mr-1" />
                              <span className="font-medium">{item.rating}</span>
                            </div>
                            <div className="text-right">
                              <p className="text-lg font-bold text-neutral-900">₹{item.price}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end mb-4">
                    <button
                      onClick={() => cancelOrder(order._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span>Cancel Order</span>
                    </button>
                  </div>              
                  <div className="border-t border-neutral-300 pt-4">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-sm font-medium text-neutral-600">Status:</span>
                        </div>
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full">
                          {order.status}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-neutral-600 mb-1">Total Amount</p>
                        <p className="text-2xl font-bold text-primary-500">₹{order.amount}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;
