import { useState } from "react"
import products from "../data/products"
import ProductCard from "../components/ProductCard"
import SectionHeading from "../components/SectionHeading"

function Shop() {
  const [category, setCategory] = useState("All")

  const categories = ["All", "Men", "Women", "Shoes", "Accessories"]

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category)

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <SectionHeading
        eyebrow="Collection"
        title="Shop All Products"
        description="Discover our latest styles and everyday essentials."
      />

      {/* Category Filter */}
      <div className="mb-10 flex flex-wrap gap-3">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`px-5 py-2 text-sm font-medium transition ${
              category === item
                ? "bg-black text-white"
                : "border border-gray-300 hover:border-black"
            }`}
          >
            {item}
          </button>
        ))}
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
            Try selecting another category.
          </p>
        </div>
      )}
    </main>
  )
}

export default Shop