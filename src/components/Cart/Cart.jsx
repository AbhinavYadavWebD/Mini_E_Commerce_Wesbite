import { useContext } from 'react'
import { FaTrash, FaShoppingCart, FaMinus, FaPlus } from 'react-icons/fa'
import './Cart.css'
import { CartContext } from '../../context/CartContext'

function Cart({ onBackClick }) {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, getProductStock } = useContext(CartContext)

  // Convert to Indian Rupees
  const getTotalPriceINR = () => {
    const totalUSD = getTotalPrice()
    return isNaN(totalUSD) ? 0 : Math.round(totalUSD * 83)
  }

  if (cartItems.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20">
        <FaShoppingCart size={64} className="text-gray-300 mb-4" />
        <p className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</p>
        <p className="text-gray-500 text-lg">Start shopping to add items</p>
      </div>
    )
  }

  return (
    <div className="w-full">
      {/* Cart Header with Back Button */}
      <div className="flex items-center justify-between bg-blue-600 text-white p-6 rounded-lg mb-6">
        <h2 className="text-3xl font-bold flex items-center gap-2">
          <FaShoppingCart /> Shopping Cart
        </h2>
        <button
          onClick={onBackClick}
          className="bg-white text-blue-600 px-4 py-2 rounded font-semibold hover:bg-gray-100 transition"
        >
          ← Back to Shop
        </button>
      </div>

      {/* Cart Items */}
      <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
        {cartItems.map((item, index) => {
          const priceINR = Math.round((item.price || 0) * 83)
          const totalItemPrice = Math.round(priceINR * item.quantity)
          return (
            <div 
              key={item.id} 
              className="flex gap-4 bg-white p-4 rounded-lg hover:shadow-md transition duration-300 border border-gray-200"
            >
              {/* Item Image */}
              <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 text-3xl overflow-hidden">
                {item.thumbnail ? (
                  <img 
                    src={item.thumbnail}
                    alt={item.title || item.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>{item.image}</span>
                )}
              </div>

              {/* Item Details */}
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 truncate text-sm">
                  {item.title || item.name}
                </h3>
                <p className="text-sm text-gray-500 capitalize mb-1">{item.category}</p>
                <p className="text-lg font-bold text-red-600">
                  ₹{priceINR}
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg">
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="text-gray-600 hover:text-blue-600 transition p-1"
                  title="Decrease quantity"
                >
                  <FaMinus size={14} />
                </button>
                <span className="font-bold text-gray-800 w-6 text-center text-sm">
                  {item.quantity}
                </span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  disabled={item.quantity >= getProductStock(item.id) + item.quantity}
                  className={`transition p-1 ${
                    item.quantity >= getProductStock(item.id) + item.quantity
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-gray-600 hover:text-blue-600'
                  }`}
                  title="Increase quantity"
                >
                  <FaPlus size={14} />
                </button>
              </div>

              {/* Item Total */}
              <div className="flex flex-col items-end justify-between">
                <div>
                  <p className="text-xs text-gray-500">Total</p>
                  <p className="font-bold text-gray-800">
                    ₹{totalItemPrice}
                  </p>
                </div>
                {/* Remove Button */}
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 p-2 rounded-lg transition duration-300"
                  title="Remove from cart"
                >
                  <FaTrash size={16} />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Cart Summary */}
      <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-gray-700">
            <span>Subtotal</span>
            <span className="font-semibold">₹{getTotalPriceINR()}</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>Shipping</span>
            <span className="font-semibold text-green-600">FREE</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>Items</span>
            <span className="font-semibold">{cartItems.reduce((acc, item) => acc + item.quantity, 0)}</span>
          </div>
          <div className="border-t-2 border-gray-300 pt-3 flex justify-between text-lg font-bold text-gray-900">
            <span>Total</span>
            <span className="text-blue-600">₹{getTotalPriceINR()}</span>
          </div>
        </div>
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-105">
          Proceed to Checkout
        </button>
      </div>
    </div>
  )
}

export default Cart
