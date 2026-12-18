import { useParams, Link } from "react-router-dom"
import products from "../data/products"
import ProductCard from "../components/ui/ProductCard"
import SectionHeading from "../components/ui/SectionHeading"

const CategoryProducts = () => {
  const { categoryName } = useParams ()

  const formattedCategory =
    categoryName.charAt(0).toUpperCase() +
    categoryName.slice(1)

  const categoryProducts = products.filter(
    (product) =>
      product.category.toLowerCase() ===
      categoryName.toLowerCase()
  )

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-8 text-sm text-gray-500">
        <Link to="/" className="hover:text-black">
          Home
        </Link>

        <span className="mx-2">/</span>

        <span className="text-black">
          {formattedCategory}
        </span>
      </div>

      <SectionHeading
        eyebrow="Category"
        title={formattedCategory}
        description={`Explore our ${formattedCategory.toLowerCase()} collection.`}
      />

      {categoryProducts.length > 0 ? (
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {categoryProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <h2 className="text-2xl font-bold">
            No products found
          </h2>

          <p className="mt-3 text-gray-500">
            We don't have products in this category yet.
          </p>

          <Link
            to="/shop"
            className="mt-6 inline-block bg-black px-8 py-3 text-sm font-semibold text-white"
          >
            View All Products
          </Link>
        </div>
      )}
    </main>
  )
}

export default CategoryProducts