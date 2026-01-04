import { useContext } from 'react'
import { FaShoppingCart, FaHome } from 'react-icons/fa'
import './Header.css'
import { CartContext } from '../../context/CartContext'

function Header({ onCartClick, showCart }) {
  const { getTotalItems } = useContext(CartContext)

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="text-white">
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <FaHome size={28} /> ShopMart
            </h1>
          </div>
          <button 
            onClick={onCartClick}
            className={`relative flex items-center gap-2 font-semibold py-2 px-6 rounded-lg transition duration-300 transform hover:scale-105 shadow-md ${
              showCart
                ? 'bg-blue-500 text-white border-2 border-white'
                : 'bg-white hover:bg-gray-100 text-blue-600'
            }`}
          >
            <FaShoppingCart size={20} />
            Cart
            {getTotalItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                {getTotalItems()}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
