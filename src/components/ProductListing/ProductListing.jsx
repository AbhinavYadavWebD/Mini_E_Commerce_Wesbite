import { useEffect, useState, useContext } from 'react'
import { FaSpinner } from 'react-icons/fa'
import ProductCard from '../ProductCard/ProductCard'
import FilterSearch from '../FilterSearch/FilterSearch'
import './ProductListing.css'
import { CartContext } from '../../context/CartContext'

const CATEGORIES = ['smartphones', 'furniture', 'fragrances', 'groceries', 'laptops']

function ProductListing({ showCart, onShowCart }) {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('')
  const { getTotalItems } = useContext(CartContext)

  // Fetch exactly 4 products from each of 5 categories (20 total)
  useEffect(() => {
    const fetchAllProducts = async () => {
      setLoading(true)
      try {
        let allProducts = []
        
        // Fetch 4 products from each category
        for (const cat of CATEGORIES) {
          const response = await fetch(`https://dummyjson.com/products/category/${cat}?limit=4`)
          const data = await response.json()
          allProducts = [...allProducts, ...(data.products || [])]
        }
        
        setProducts(allProducts)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAllProducts()
  }, [])

  // Apply filters and search
  useEffect(() => {
    let filtered = products

    // Filter by category
    if (category) {
      filtered = filtered.filter(p => 
        p.category === category
      )
    }

    // Filter by search
    if (search) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Sort by price
    if (sort === 'low') {
      filtered = [...filtered].sort((a, b) => a.price - b.price)
    } else if (sort === 'high') {
      filtered = [...filtered].sort((a, b) => b.price - a.price)
    }

    setFilteredProducts(filtered)
  }, [products, search, category, sort])

  const handleFilterChange = (searchValue, categoryValue, sortValue) => {
    setSearch(searchValue)
    setCategory(categoryValue)
    setSort(sortValue)
  }

  if (showCart) {
    return null // Cart will be shown in App.jsx
  }

  return (
    <div>
      {/* Filter Section */}
      <FilterSearch onFilterChange={handleFilterChange} />

      {/* Products Section */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {category ? `${category} Products` : 'All Products'}
          </h2>
          <span className="text-gray-600 font-semibold">
            Showing {filteredProducts.length} products
          </span>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <FaSpinner size={48} className="text-blue-600 animate-spin mb-4" />
            <p className="text-xl text-gray-600">Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-xl text-gray-600">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductListing


