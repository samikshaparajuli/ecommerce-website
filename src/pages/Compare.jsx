import { Link } from "react-router-dom"
import { X } from "lucide-react"

function Compare() {
  const compareProducts =
    JSON.parse(localStorage.getItem("compareProducts")) || []

  const removeProduct = (id) => {
    const updatedProducts = compareProducts.filter(
      (product) => product.id !== id
    )

    localStorage.setItem(
      "compareProducts",
      JSON.stringify(updatedProducts)
    )

    window.location.reload()
  }

  if (compareProducts.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-center lg:px-8">
        <h1 className="text-3xl font-bold">
          No Products to Compare
        </h1>

        <p className="mt-3 text-gray-500">
          Add products to compare them side by side.
        </p>

        <Link
          to="/shop"
          className="mt-6 inline-block bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          Browse Products
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-gray-500">
          Product Comparison
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Compare Products
        </h1>
      </div>

      <div className="overflow-x-auto">
        <div
          className="grid min-w-[700px] gap-4"
          style={{
            gridTemplateColumns: `repeat(${compareProducts.length}, minmax(200px, 1fr))`,
          }}
        >
          {compareProducts.map((product) => (
            <div
              key={product.id}
              className="border border-gray-200 p-5"
            >
              {/* Remove */}
              <div className="flex justify-end">
                <button
                  onClick={() => removeProduct(product.id)}
                  className="rounded-full p-2 hover:bg-gray-100"
                  aria-label="Remove from comparison"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Image */}
              <img
                src={product.image}
                alt={product.name}
                className="h-64 w-full object-cover"
              />

              {/* Name */}
              <h2 className="mt-5 text-lg font-semibold">
                {product.name}
              </h2>

              {/* Details */}
              <div className="mt-6 space-y-4 text-sm">
                <div className="border-t pt-4">
                  <p className="text-gray-500">
                    Category
                  </p>

                  <p className="mt-1 font-medium">
                    {product.category}
                  </p>
                </div>

                <div className="border-t pt-4">
                  <p className="text-gray-500">
                    Price
                  </p>

                  <p className="mt-1 font-semibold">
                    Rs. {product.price}
                  </p>
                </div>

                <div className="border-t pt-4">
                  <p className="text-gray-500">
                    Rating
                  </p>

                  <p className="mt-1 font-medium">
                    ⭐ {product.rating || "N/A"} / 5
                  </p>
                </div>

                <div className="border-t pt-4">
                  <p className="text-gray-500">
                    Availability
                  </p>

                  <p className="mt-1 font-medium">
                    In Stock
                  </p>
                </div>
              </div>

              <Link
                to={`/product/${product.id}`}
                className="mt-6 block w-full bg-black py-3 text-center text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                View Product
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/shop"
          className="text-sm font-medium underline"
        >
          Continue Shopping
        </Link>
      </div>
    </main>
  )
}

export default Compare