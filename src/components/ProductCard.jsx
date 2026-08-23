import { Link, useNavigate } from "react-router-dom"
import { Heart, ShoppingBag } from "lucide-react"

function ProductCard({ product }) {
  const navigate = useNavigate()

  const handleAddToCart = () => {
    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || []

    const existingProduct = existingCart.find(
      (item) => item.id === product.id
    )

    let updatedCart

    if (existingProduct) {
      updatedCart = existingCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    } else {
      updatedCart = [
        ...existingCart,
        {
          ...product,
          quantity: 1,
        },
      ]
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart))

    navigate("/cart")
  }

  const handleWishlist = () => {
    const existingWishlist =
      JSON.parse(localStorage.getItem("wishlist")) || []

    const alreadyAdded = existingWishlist.some(
      (item) => item.id === product.id
    )

    if (alreadyAdded) {
      const updatedWishlist = existingWishlist.filter(
        (item) => item.id !== product.id
      )

      localStorage.setItem(
        "wishlist",
        JSON.stringify(updatedWishlist)
      )
    } else {
      const updatedWishlist = [
        ...existingWishlist,
        product,
      ]

      localStorage.setItem(
        "wishlist",
        JSON.stringify(updatedWishlist)
      )
    }

    navigate("/wishlist")
  }

  return (
    <article className="group">
      <div className="relative overflow-hidden bg-gray-100">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        {product.discount && (
          <span className="absolute left-3 top-3 bg-black px-3 py-1 text-xs font-semibold text-white">
            -{product.discount}%
          </span>
        )}

        <button
          onClick={handleWishlist}
          className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-sm transition hover:scale-105"
          aria-label={`Add ${product.name} to wishlist`}
        >
          <Heart size={18} />
        </button>

        <button
          onClick={handleAddToCart}
          className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 bg-white py-3 text-sm font-semibold opacity-0 transition group-hover:opacity-100"
        >
          <ShoppingBag size={17} />
          Add to Cart
        </button>
      </div>

      <div className="pt-4">
        <p className="text-xs uppercase tracking-wider text-gray-500">
          {product.category}
        </p>

        <Link to={`/product/${product.id}`}>
          <h3 className="mt-1 font-semibold hover:underline">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-2">
          <span className="font-semibold">
            ${product.price}
          </span>

          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProductCard