import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Heart, ShoppingCart } from "lucide-react"

function ProductCard({ product }) {
  const navigate = useNavigate()

  const [isCompared, setIsCompared] = useState(() => {
    const compareProducts =
      JSON.parse(localStorage.getItem("compareProducts")) || []

    return compareProducts.some(
      (item) => item.id === product.id
    )
  })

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

  const handleCompare = (e) => {
    e.preventDefault()
    e.stopPropagation()

    const compareProducts =
      JSON.parse(localStorage.getItem("compareProducts")) || []

    const alreadyExists = compareProducts.some(
      (item) => item.id === product.id
    )

    let updatedProducts

    if (alreadyExists) {
      updatedProducts = compareProducts.filter(
        (item) => item.id !== product.id
      )

      setIsCompared(false)
    } else {
      if (compareProducts.length >= 3) {
        alert("You can compare up to 3 products.")
        return
      }

      updatedProducts = [
        ...compareProducts,
        product,
      ]

      setIsCompared(true)
    }

    localStorage.setItem(
      "compareProducts",
      JSON.stringify(updatedProducts)
    )
  }

  return (
    <div className="group relative overflow-hidden rounded-xl bg-white text-black shadow-sm transition hover:shadow-md dark:bg-gray-900 dark:text-white">

      {/* Wishlist */}
      <button
        type="button"
        onClick={addToWishlist}
        className="absolute right-3 top-3 z-10 rounded-full bg-white p-2 text-black shadow-sm transition hover:bg-gray-100 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
        aria-label="Add to wishlist"
      >
        <Heart size={18} />
      </button>

      {/* Compare */}
      <button
        type="button"
        onClick={handleCompare}
        className="absolute right-3 top-14 z-10 rounded-full bg-white px-3 py-2 text-xs font-medium text-black shadow-sm transition hover:bg-gray-100 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
      >
        {isCompared ? "Compared" : "Compare"}
      </button>

      {/* Product Image */}
      <Link to={`/product/${product.id}`}>
        <div className="aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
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
          <h3 className="mb-2 font-medium text-gray-900 hover:text-gray-600 dark:text-white dark:hover:text-gray-300">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-between gap-2">

          <p className="font-semibold text-gray-900 dark:text-white">
            Rs. {product.price}
          </p>

          {/* Cart */}
          <button
            type="button"
            onClick={addToCart}
            className="rounded-lg bg-black p-2 text-white transition hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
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