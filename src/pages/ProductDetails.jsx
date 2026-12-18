import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { Heart, Minus, Plus, Star } from "lucide-react"
import products from "../data/products"
import Button from "../components/ui/Button"
import ProductCard from "../components/ui/ProductCard"

const ProductDetails = () => {
  const { id } = useParams()

  const product = products.find(
    (item) => item.id === Number(id)
  )

  const [quantity, setQuantity] = useState(1)
  
  // Image Gallery
  const [selectedImage, setSelectedImage] = useState(
    product?.image || ""
  )

  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.[0] || ""
  )

  // Review states
  const [reviews, setReviews] = useState([])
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

  // Load reviews for this product
  useEffect(() => {
    if (!product) return

    const savedReviews =
      JSON.parse(
        localStorage.getItem(`reviews-${product.id}`)
      ) || []

    setReviews(savedReviews)
  }, [product])

  // Update selected image when product changes
  useEffect(() => {
    if (!product) return

    setSelectedImage(product.image)
  }, [product])

  if (!product) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-20 text-center dark:bg-gray-950 dark:text-white">
        <h1 className="text-3xl font-bold">
          Product Not Found
        </h1>

        <p className="mt-3 text-gray-500 dark:text-gray-400">
          The product you're looking for doesn't exist.
        </p>

        <Link
          to="/shop"
          className="mt-8 inline-block bg-black px-8 py-3 text-sm font-semibold text-white"
        >
          Back to Shop
        </Link>
      </main>
    )
  }

  const increaseQuantity = () => {
    setQuantity((current) => current + 1)
  }

  const decreaseQuantity = () => {
    setQuantity((current) =>
      current > 1 ? current - 1 : 1
    )
  }

  // Add product to cart
  const handleAddToCart = () => {
    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || []

    const existingItem = existingCart.find(
      (item) =>
        item.id === product.id &&
        item.selectedSize === selectedSize
    )

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      existingCart.push({
        ...product,
        quantity,
        selectedSize,
      })
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(existingCart)
    )

    alert("Product added to cart!")
  }

  // Add or remove product from wishlist
  const handleWishlist = () => {
    const existingWishlist =
      JSON.parse(localStorage.getItem("wishlist")) || []

    const alreadyExists = existingWishlist.some(
      (item) => item.id === product.id
    )

    if (alreadyExists) {
      const updatedWishlist = existingWishlist.filter(
        (item) => item.id !== product.id
      )

      localStorage.setItem(
        "wishlist",
        JSON.stringify(updatedWishlist)
      )

      alert("Removed from wishlist!")
    } else {
      existingWishlist.push(product)

      localStorage.setItem(
        "wishlist",
        JSON.stringify(existingWishlist)
      )

      alert("Added to wishlist!")
    }
  }

  // Submit review
  const handleReviewSubmit = (e) => {
    e.preventDefault()

    if (!reviewName.trim() || !reviewText.trim()) {
      return
    }

    const newReview = {
      id: Date.now(),
      name: reviewName.trim(),
      text: reviewText.trim(),
      rating: reviewRating,
    }

    const updatedReviews = [
      ...reviews,
      newReview,
    ]

    setReviews(updatedReviews)

    localStorage.setItem(
      `reviews-${product.id}`,
      JSON.stringify(updatedReviews)
    )

    setReviewName("")
    setReviewText("")
    setReviewRating(5)

    alert("Review submitted!")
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

  const displayedRecentlyViewed =
    recentlyViewed.filter(
      (item) => item.id !== product.id
    )

  return (
    <main className="mx-auto max-w-7xl bg-white px-4 py-10 text-black dark:bg-gray-950 dark:text-white lg:px-8">

      {/* Breadcrumb */}
      <div className="mb-8 flex items-center text-sm">
        <Link
          to="/"
          className="text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white"
        >
          Home
        </Link>

        <span className="mx-2 text-gray-400 dark:text-gray-500">
          /
        </span>

        <Link
          to="/shop"
          className="text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white"
        >
          Shop
        </Link>

        <span className="mx-2 text-gray-400 dark:text-gray-500">
          /
        </span>

        <span className="font-medium text-black dark:text-white">
          {product.name}
        </span>
      </div>

      {/* Product */}
      <div className="grid gap-10 lg:grid-cols-2">

        {/* Product Image Gallery */}
        <div className="flex justify-center">
          <div className="w-full max-w-md">

            {/* Main Image with Zoom */}
            <div className="group relative overflow-hidden bg-gray-100 dark:bg-gray-800">
              <img
                src={selectedImage}
                alt={product.name}
                className="h-auto max-h-[500px] w-full object-contain transition duration-500 group-hover:scale-110"
              />

              {product.discount && (
                <span className="absolute left-4 top-4 bg-black px-3 py-2 text-xs font-semibold text-white">
                  -{product.discount}%
                </span>
              )}
            </div>

            {/* Image Thumbnail */}
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => setSelectedImage(product.image)}
                className="h-20 w-20 overflow-hidden border-2 border-black dark:border-white"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </button>
            </div>

          </div>
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">

          <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
            {product.category}
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="mt-5 flex items-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={18}
                  className="fill-current"
                />
              ))}
            </div>

            <span className="text-sm text-gray-500 dark:text-gray-400">
              {product.rating} / 5
            </span>
          </div>

          {/* Price */}
          <div className="mt-6 flex items-center gap-3">
            <span className="text-2xl font-bold">
              Rs. {product.price}
            </span>

            {product.originalPrice && (
              <span className="text-lg text-gray-400 line-through">
                Rs. {product.originalPrice}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="mt-6 max-w-xl leading-7 text-gray-600 dark:text-gray-300">
            {product.description}
          </p>

          <div className="my-8 border-t border-gray-200 dark:border-gray-700" />

          {/* Size */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold">
                Select Size
              </h3>

              <button className="text-sm text-gray-500 underline dark:text-gray-300">
                Size Guide
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-12 border px-4 py-3 text-sm font-medium transition ${
                    selectedSize === size
                      ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                      : "border-gray-300 hover:border-black dark:border-gray-600 dark:hover:border-white"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-8">
            <h3 className="mb-3 font-semibold">
              Quantity
            </h3>

            <div className="flex w-fit items-center border border-gray-300 dark:border-gray-600">
              <button
                onClick={decreaseQuantity}
                className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Decrease quantity"
              >
                <Minus size={18} />
              </button>

              <span className="w-12 text-center font-medium">
                {quantity}
              </span>

              <button
                onClick={increaseQuantity}
                className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Increase quantity"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex gap-3">
            <Button
              className="flex-1"
              onClick={handleAddToCart}
            >
              Add to Cart
            </Button>

            <button
              onClick={handleWishlist}
              className="border border-gray-300 p-4 transition hover:border-black dark:border-gray-600 dark:hover:border-white"
              aria-label="Add to wishlist"
            >
              <Heart size={21} />
            </button>
          </div>

          {/* Product Information */}
          <div className="mt-10 border-t border-gray-200 pt-6 dark:border-gray-700">
            <div className="flex justify-between border-b border-gray-200 py-4 dark:border-gray-700">
              <span className="font-medium">
                Category
              </span>

              <span className="text-gray-500 dark:text-gray-400">
                {product.category}
              </span>
            </div>

            <div className="flex justify-between py-4">
              <span className="font-medium">
                Availability
              </span>

              <span className="text-gray-500 dark:text-gray-400">
                In Stock
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Reviews & Ratings */}
      <section className="mt-20 border-t border-gray-200 pt-12 dark:border-gray-700">

        <div className="mb-8">
          <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
            Customer Feedback
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            Reviews & Ratings
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Write Review */}
          <form
            onSubmit={handleReviewSubmit}
            className="border border-gray-200 p-6 dark:border-gray-700"
          >
            <h3 className="text-xl font-semibold">
              Write a Review
            </h3>

            {/* Name */}
            <div className="mt-6">
              <label className="text-sm font-medium">
                Your Name
              </label>

              <input
                type="text"
                value={reviewName}
                onChange={(e) =>
                  setReviewName(e.target.value)
                }
                placeholder="Enter your name"
                required
                className="mt-2 w-full border border-gray-300 bg-white px-4 py-3 text-black outline-none focus:border-black dark:border-gray-600 dark:bg-gray-900 dark:text-white dark:focus:border-white"
              />
            </div>

            {/* Rating */}
            <div className="mt-6">
              <label className="text-sm font-medium">
                Your Rating
              </label>

              <div className="mt-3 flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() =>
                      setReviewRating(star)
                    }
                    aria-label={`Rate ${star} stars`}
                  >
                    <Star
                      size={24}
                      className={
                        star <= reviewRating
                          ? "fill-current"
                          : "text-gray-300 dark:text-gray-600"
                      }
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Review */}
            <div className="mt-6">
              <label className="text-sm font-medium">
                Your Review
              </label>

              <textarea
                value={reviewText}
                onChange={(e) =>
                  setReviewText(e.target.value)
                }
                placeholder="Write your review..."
                required
                rows="5"
                className="mt-2 w-full resize-none border border-gray-300 bg-white px-4 py-3 text-black outline-none focus:border-black dark:border-gray-600 dark:bg-gray-900 dark:text-white dark:focus:border-white"
              />
            </div>

            <button
              type="submit"
              className="mt-6 w-full bg-black py-3 text-sm font-semibold text-white transition hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              Submit Review
            </button>
          </form>

          {/* Reviews List */}
          <div>
            <h3 className="text-xl font-semibold">
              Customer Reviews
            </h3>

            {reviews.length === 0 ? (
              <div className="mt-6 border border-gray-200 p-6 text-center dark:border-gray-700">
                <p className="text-gray-500 dark:text-gray-400">
                  No reviews yet.
                </p>

                <p className="mt-1 text-sm text-gray-400 dark:text-gray-500">
                  Be the first to review this product!
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className="border-b border-gray-200 pb-5 dark:border-gray-700"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="font-semibold">
                        {review.name}
                      </h4>

                      <div className="flex">
                        {[1, 2, 3, 4, 5].map(
                          (star) => (
                            <Star
                              key={star}
                              size={16}
                              className={
                                star <= review.rating
                                  ? "fill-current"
                                  : "text-gray-300 dark:text-gray-600"
                              }
                            />
                          )
                        )}
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                      {review.text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 border-t border-gray-200 pt-12 dark:border-gray-700">

          <div className="mb-8">
            <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
              You May Also Like
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Related Products
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard
                key={relatedProduct.id}
                product={relatedProduct}
              />
            ))}
          </div>

        </section>
      )}

      {/* Recently Viewed Products */}
      {displayedRecentlyViewed.length > 0 && (
        <section className="mt-20 border-t border-gray-200 pt-12 dark:border-gray-700">

          <div className="mb-8">
            <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
              Your History
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Recently Viewed
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {displayedRecentlyViewed.map(
              (recentProduct) => (
                <ProductCard
                  key={recentProduct.id}
                  product={recentProduct}
                />
              )
            )}
          </div>

        </section>
      )}

    </main>
  )
}

export default ProductDetails