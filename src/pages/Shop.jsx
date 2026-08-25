import { useState } from "react"
import products from "../data/products"
import ProductCard from "../components/ui/ProductCard"
import SectionHeading from "../components/ui/SectionHeading"

function Shop() {
  const [category, setCategory] = useState("All")
  const [priceRange, setPriceRange] = useState("All")
  const [sortBy, setSortBy] = useState("default")

  const categories = ["All", "Men", "Women", "Shoes", "Accessories"]

  let filteredProducts =
    category === "All"
      ? [...products]
      : products.filter((product) => product.category === category)

  // Price filter
  if (priceRange === "under-40") {
    filteredProducts = filteredProducts.filter(
      (product) => product.price < 40
    )
  }

  if (priceRange === "40-59") {
    filteredProducts = filteredProducts.filter(
      (product) => product.price >= 40 && product.price <= 59
    )
  }

  if (priceRange === "60-79") {
    filteredProducts = filteredProducts.filter(
      (product) => product.price >= 60 && product.price <= 79
    )
  }

  // Sorting
  if (sortBy === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price)
  }

  if (sortBy === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price)
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <SectionHeading
        eyebrow="Collection"
        title="Shop All Products"
        description="Discover our latest styles and everyday essentials."
      />

      {/* Filters and Sorting */}
      <div className="mb-10 flex flex-col gap-5 border-y border-gray-200 py-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">

        {/* Category */}
        <div className="flex items-center gap-3">
          <label
            htmlFor="category"
            className="text-sm font-medium"
          >
            Category
          </label>

          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-300 bg-white px-4 py-2 text-sm outline-none transition focus:border-black"
          >
            {categories.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3">
          <label
            htmlFor="price"
            className="text-sm font-medium"
          >
            Price
          </label>

          <select
            id="price"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="border border-gray-300 bg-white px-4 py-2 text-sm outline-none transition focus:border-black"
          >
            <option value="All">
              All Prices
            </option>

            <option value="under-40">
              Under Rs. 40
            </option>

            <option value="40-59">
              Rs. 40 - Rs. 59
            </option>

            <option value="60-79">
              Rs. 60 - Rs. 79
            </option>
          </select>
        </div>

        {/* Sort */}
        <div className="flex items-center gap-3">
          <label
            htmlFor="sort"
            className="text-sm font-medium"
          >
            Sort by
          </label>

          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 bg-white px-4 py-2 text-sm outline-none transition focus:border-black"
          >
            <option value="default">
              Default
            </option>

            <option value="low-high">
              Price: Low to High
            </option>

            <option value="high-low">
              Price: High to Low
            </option>
          </select>
        </div>
      </div>

      {/* Products */}
      {filteredProducts.length > 0 ? (
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <h3 className="text-xl font-semibold">
            No products found
          </h3>

          <p className="mt-2 text-gray-500">
            Try changing your filters.
          </p>
        </div>
      )}
    </main>
  )
}

export default Shop