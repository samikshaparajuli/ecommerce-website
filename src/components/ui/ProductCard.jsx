import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Heart, ShoppingCart } from "lucide-react"

function ProductCard({ product }) {
  const navigate = useNavigate()

  const addToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()

    const cart =
      JSON.parse(localStorage.getItem("cart")) || []

    const existingProduct = cart.find(
      (item) => item.id === product.id
    )

    let updatedCart

    if (existingProduct) {
      updatedCart = cart.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    } else {
      updatedCart = [
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    )

    navigate("/cart")
  }

  const addToWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()

    const wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || []

    const alreadyExists = wishlist.some(
      (item) => item.id === product.id
    )

    if (alreadyExists) {
      return
    }

    const updatedWishlist = [
      ...wishlist,
      product,
    ]

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    )

    navigate("/wishlist")
  }

  return (
    <div className="group relative overflow-hidden rounded-xl bg-[#F8F3EC] text-[#24201D] shadow-sm transition hover:shadow-md dark:bg-gray-900 dark:text-white">

      {/* Wishlist */}
      <button
        type="button"
        onClick={addToWishlist}
        className="absolute right-3 top-3 z-10 rounded-full bg-white p-2 text-black shadow-sm transition hover:bg-gray-100 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
        aria-label="Add to wishlist"
      >
        <Heart size={18} />
      </button>

      {/* Product Image */}
      <Link to={`/product/${product.id}`}>
        <div className="aspect-square overflow-hidden bg-[#EDE5DA] dark:bg-gray-800">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-4">

        <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">
          {product.category}
        </p>

        <Link to={`/product/${product.id}`}>
          <h3 className="mb-2 font-medium text-[#24201D] hover:text-[#7A5A43] dark:text-white dark:hover:text-gray-300">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-between gap-2">

          <p className="font-semibold text-[#24201D] dark:text-white">
            Rs. {product.price}
          </p>

          {/* Cart */}
          <button
            type="button"
            onClick={addToCart}
            className="rounded-lg bg-[#5F4634] p-2 text-white transition hover:bg-[#7A5A43] dark:bg-white dark:text-black dark:hover:bg-gray-200"
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>

        </div>
      </div>
    </div>
  )
}

export default ProductCard