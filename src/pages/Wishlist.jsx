import { Link } from "react-router-dom"
import { Trash2 } from "lucide-react"
import { useState } from "react"
import ProductCard from "../components/ui/ProductCard"

const Wishlist = () => {
  const [wishlist, setWishlist] = useState(
    JSON.parse(localStorage.getItem("wishlist")) || []
  )

  const removeFromWishlist = (id) => {
    const updatedWishlist = wishlist.filter(
      (product) => product.id !== id
    )

    setWishlist(updatedWishlist)

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-gray-500">
          Saved Items
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          My Wishlist
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          {wishlist.length} item
          {wishlist.length !== 1 ? "s" : ""} saved
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="flex min-h-[350px] flex-col items-center justify-center border border-gray-200 text-center">
          <h2 className="text-2xl font-semibold">
            Your wishlist is empty
          </h2>

          <p className="mt-2 max-w-md text-sm text-gray-500">
            Save products you love and find them here later.
          </p>

          <Link
            to="/shop"
            className="mt-6 bg-black px-6 py-3 text-sm font-semibold text-white"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {wishlist.map((product) => (
            <div key={product.id} className="relative">
              <ProductCard product={product} />

              <button
                onClick={() => removeFromWishlist(product.id)}
                className="mt-3 flex items-center gap-2 text-sm text-gray-500 hover:text-black"
              >
                <Trash2 size={16} />
                Remove from Wishlist
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

export default Wishlist