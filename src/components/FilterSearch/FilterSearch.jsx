import { useState } from 'react'
import { FaSearch, FaTimes } from 'react-icons/fa'
import './FilterSearch.css'

function FilterSearch({ onFilterChange }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('')

  // 5 categories for 20 products (4 per category)
  const CATEGORIES = ['smartphones', 'furniture', 'fragrances', 'groceries', 'laptops']

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearch(value)
    onFilterChange(value, category, sort)
  }

  const handleCategoryChange = (e) => {
    const value = e.target.value
    setCategory(value)
    onFilterChange(search, value, sort)
  }

  const handleSortChange = (e) => {
    const value = e.target.value
    setSort(value)
    onFilterChange(search, category, value)
  }

  const handleClearFilters = () => {
    setSearch('')
    setCategory('')
    setSort('')
    onFilterChange('', '', '')
  }

  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-6 border border-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Search */}
        <div className="relative">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <FaSearch className="inline mr-2" size={14} /> Search Product
          </label>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={handleSearchChange}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* Category Dropdown */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Category
          </label>
          <select 
            value={category} 
            onChange={handleCategoryChange}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Sort Dropdown */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Sort by Price
          </label>
          <select 
            value={sort} 
            onChange={handleSortChange}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
          >
            <option value="">No Sort</option>
            <option value="low">Low to High</option>
            <option value="high">High to Low</option>
          </select>
        </div>

        {/* Clear Button */}
        {(search || category || sort) && (
          <div className="flex items-end">
            <button 
              onClick={handleClearFilters}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center gap-2"
            >
              <FaTimes size={16} /> Clear
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default FilterSearch
     