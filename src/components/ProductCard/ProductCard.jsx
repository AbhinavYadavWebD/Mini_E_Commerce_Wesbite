import { useContext, useState, useEffect } from 'react'
import { FaShoppingCart, FaCheck, FaExclamationCircle } from 'react-icons/fa'
import './ProductCard.css'
import { CartContext } from '../../context/CartContext'

function ProductCard({ product }) {
  const { addToCart, cartItems, getProductStock } = useContext(CartContext)
  const [isAnimating, setIsAnimating] = useState(false)
  
  useEffect(() => {
    // Trigger animation after 0.5 seconds
    const timer = setTimeout(() => {
      setIsAnimating(true)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  const remainingStock = getProductStock(product.id, product.stock)
  const isOutOfStock = remainingStock <= 0
  const itemInCart = cartItems.find(item => item.id === product.id)
  
  // Convert to Indian Rupees (1 USD ≈ 83 INR)
  const priceINR = Math.round(product.price * 83)

  return (
    <div className={`transform transition-all duration-500 ${isAnimating ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
      <div className={`bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col overflow-hidden ${isOutOfStock ? 'opacity-50' : ''}`}>
        
        {/* Product Image */}
        <div className="relative bg-gray-100 h-48 flex items-center justify-center overflow-hidden group">
          {product.thumbnail ? (
            <img 
              src={product.thumbnail} 
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <span className="text-6xl">{product.image}</span>
          )}
          
          {/* Discount Badge */}
          {product.discountPercentage && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
              -{product.discountPercentage}%
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-gray-800 text-sm line-clamp-2 mb-2">
              {product.title}
            </h3>
            <p className="text-xs text-gray-500 capitalize mb-2">{product.category}</p>
            
            {/* Price */}
            <p className="text-lg font-bold text-blue-600 mb-3">
              ₹{priceINR}
            </p>
          </div>

          {/* Stock Status */}
          <div className="mb-3 flex items-center gap-2">
            {isOutOfStock ? (
              <div className="flex items-center gap-1 text-gray-500 bg-gray-100 px-3 py-1 rounded text-xs font-semibold">
                <FaExclamationCircle size={14} />
                Out of stock
              </div>
            ) : (
              <div className="flex items-center gap-1 text-green-600 bg-green-50 px-3 py-1 rounded text-xs font-semibold">
                <FaCheck size={14} />
                In stock ({remainingStock})
              </div>
            )}
          </div>

          {/* In Cart Badge */}
          {itemInCart && (
            <div className="mb-3 bg-blue-100 text-blue-800 px-3 py-1 rounded text-xs font-semibold text-center">
              ✓ In cart ({itemInCart.quantity})
            </div>
          )}

          {/* Add to Cart Button */}
          <button
            onClick={() => addToCart(product)}
            disabled={isOutOfStock}
            className={`w-full py-2 px-4 rounded font-semibold transition duration-300 flex items-center justify-center gap-2 text-sm ${
              isOutOfStock
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white hover:shadow-lg transform hover:scale-105'
            }`}
          >
            <FaShoppingCart size={14} />
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
