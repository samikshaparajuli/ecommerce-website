
import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { Heart, Minus, Plus, Star } from "lucide-react"
import products from "../data/products"
import Button from "../components/ui/Button"
import ProductCard from "../components/ui/ProductCard"

const ProductDetailsContent = ({ id }) => {
  const product = products.find((item) => item.id === Number(id))

  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(product?.image || "")
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "")

  const [reviews, setReviews] = useState(() =>
    product
      ? JSON.parse(localStorage.getItem(`reviews-${product.id}`)) || []
      : []
  )

  const [reviewName, setReviewName] = useState("")
  const [reviewText, setReviewText] = useState("")
  const [reviewRating, setReviewRating] = useState(5)

  // Recently Viewed Products
  useEffect(() => {
    if (!product) return

    const recentlyViewed =
      JSON.parse(localStorage.getItem("recentlyViewed")) || []

    const withoutCurrentProduct = recentlyViewed.filter(
      (item) => item.id !== product.id
    )

    const updatedRecentlyViewed = [
      product,
      ...withoutCurrentProduct,
    ].slice(0, 4)

    localStorage.setItem(
      "recentlyViewed",
      JSON.stringify(updatedRecentlyViewed)
    )
  }, [product])

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <h2 className="text-3xl font-bold mb-4">
          Product Not Found
        </h2>

        <p className="text-gray-500 mb-6">
          Sorry, the product you are looking for does not exist.
        </p>

        <Link to="/shop">
          <Button>Back to Shop</Button>
        </Link>
      </div>
    )
  }

  // Increase quantity
  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1)
  }

  // Decrease quantity
  const decreaseQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1))
  }

  // Add product to cart
  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || []

    const existingProduct = cart.find(
      (item) =>
        item.id === product.id &&
        item.size === selectedSize
    )

    if (existingProduct) {
      existingProduct.quantity += quantity
    } else {
      cart.push({
        ...product,
        quantity,
        size: selectedSize,
      })
    }

    localStorage.setItem("cart", JSON.stringify(cart))

    alert("Product added to cart successfully!")
  }

  // Add product to wishlist
  const addToWishlist = () => {
    const wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || []

    const alreadyExists = wishlist.some(
      (item) => item.id === product.id
    )

    if (alreadyExists) {
      alert("Product is already in your wishlist!")
      return
    }

    wishlist.push(product)

    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    )

    alert("Product added to wishlist!")
  }

  // Submit product review
  const handleReviewSubmit = (e) => {
    e.preventDefault()

    if (!reviewName.trim() || !reviewText.trim()) {
      alert("Please enter your name and review.")
      return
    }

    const newReview = {
      id: Date.now(),
      name: reviewName,
      text: reviewText,
      rating: reviewRating,
      date: new Date().toLocaleDateString(),
    }

    const updatedReviews = [...reviews, newReview]

    setReviews(updatedReviews)

    localStorage.setItem(
      `reviews-${product.id}`,
      JSON.stringify(updatedReviews)
    )

    setReviewName("")
    setReviewText("")
    setReviewRating(5)

    alert("Review submitted successfully!")
  }

  // Related products
  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 4)

  // Recently viewed products
  const recentlyViewed =
    JSON.parse(localStorage.getItem("recentlyViewed")) || []

  const filteredRecentlyViewed = recentlyViewed.filter(
    (item) => item.id !== product.id
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Product Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Product Image */}
        <div>
          <div className="bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden">
            <img
              src={selectedImage || product.image}
              alt={product.name}
              className="w-full h-[450px] object-contain"
            />
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={() => setSelectedImage(product.image)}
              className="border rounded-lg overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-20 h-20 object-contain"
              />
            </button>
          </div>
        </div>

        {/* Product Information */}
        <div>
          <p className="text-sm text-gray-500 mb-2">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold mb-4">
            {product.name}
          </h1>

          <p className="text-2xl font-semibold mb-4">
            Rs. {product.price}
          </p>

          <div className="flex items-center gap-2 mb-5">
            <Star className="text-yellow-500 fill-yellow-500" size={18} />
            <span>
              {product.rating || "No rating"}
            </span>
          </div>

          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Size Selection */}
          {product.sizes?.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold mb-3">
                Select Size
              </h3>

              <div className="flex gap-3 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-lg ${
                      selectedSize === size
                        ? "bg-black text-white border-black"
                        : "border-gray-300"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">
              Quantity
            </h3>

            <div className="flex items-center gap-4">
              <button
                onClick={decreaseQuantity}
                className="border p-2 rounded-lg"
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>

              <span className="font-semibold">
                {quantity}
              </span>

              <button
                onClick={increaseQuantity}
                className="border p-2 rounded-lg"
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 flex-wrap">
            <Button onClick={addToCart}>
              Add to Cart
            </Button>

            <button
              onClick={addToWishlist}
              className="border rounded-lg p-3 hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="Add to wishlist"
            >
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-6">
          Customer Reviews
        </h2>

        <div className="space-y-4 mb-8">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <div
                key={review.id}
                className="border dark:border-gray-700 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">
                    {review.name}
                  </h3>

                  <span className="text-sm text-gray-500">
                    {review.date}
                  </span>
                </div>

                <div className="flex gap-1 mb-2">
                  {Array.from(
                    { length: review.rating },
                    (_, index) => (
                      <Star
                        key={index}
                        size={16}
                        className="text-yellow-500 fill-yellow-500"
                      />
                    )
                  )}
                </div>

                <p className="text-gray-600 dark:text-gray-300">
                  {review.text}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">
              No reviews yet. Be the first to review this product.
            </p>
          )}
        </div>

        {/* Review Form */}
        <form
          onSubmit={handleReviewSubmit}
          className="max-w-xl space-y-4"
        >
          <h3 className="text-xl font-semibold">
            Write a Review
          </h3>

          <input
            type="text"
            value={reviewName}
            onChange={(e) => setReviewName(e.target.value)}
            placeholder="Your Name"
            className="w-full border rounded-lg p-3 dark:bg-gray-800"
          />

          <select
            value={reviewRating}
            onChange={(e) =>
              setReviewRating(Number(e.target.value))
            }
            className="w-full border rounded-lg p-3 dark:bg-gray-800"
          >
            {[5, 4, 3, 2, 1].map((rating) => (
              <option key={rating} value={rating}>
                {rating} Star{rating > 1 ? "s" : ""}
              </option>
            ))}
          </select>

          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Write your review..."
            rows="4"
            className="w-full border rounded-lg p-3 dark:bg-gray-800"
          />

          <Button type="submit">
            Submit Review
          </Button>
        </form>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">
            Related Products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Products */}
      {filteredRecentlyViewed.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">
            Recently Viewed
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredRecentlyViewed.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

const ProductDetails = () => {
  const { id } = useParams()

  return <ProductDetailsContent key={id} id={id} />
}

export default ProductDetails
