import { useState } from 'react'
import './App.css'
import Header from './components/Header/Header'
import ProductListing from './components/ProductListing/ProductListing'
import Cart from './components/Cart/Cart'

function App() {
  const [showCart, setShowCart] = useState(false)

  const handleBackHome = () => {
    setShowCart(false)
  }

  return (
    <>
      <Header onCartClick={() => setShowCart(!showCart)} showCart={showCart} />
      <main className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {!showCart ? (
            <ProductListing showCart={showCart} onShowCart={setShowCart} />
          ) : (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <Cart onBackClick={handleBackHome} />
            </div>
          )}
        </div>
      </main>
    </>
  )
}

export default App
