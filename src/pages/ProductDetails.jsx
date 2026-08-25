import { useState } from "react"
import { useParams, Link } from "react-router-dom"
import { Heart, Minus, Plus, Star } from "lucide-react"
import products from "../data/products"
import Button from "../components/ui/Button"
import ProductCard from "../components/ui/ProductCard"

function ProductDetails() {
  const { id } = useParams()

  const product = products.find(
    (item) => item.id === Number(id)
  )

  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.[0] || ""
  )

  if (!product) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">
          Product Not Found
        </h1>

        <p className="mt-3 text-gray-500">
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

  // Related products
  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 4)

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8">

      {/* Breadcrumb */}
      <div className="mb-8 text-sm text-gray-500">
        <Link
          to="/"
          className="hover:text-black"
        >
          Home
        </Link>

        <span className="mx-2">/</span>

        <Link
          to="/shop"
          className="hover:text-black"
        >
          Shop
        </Link>

        <span className="mx-2">/</span>

        <span className="text-black">
          {product.name}
        </span>
      </div>

      {/* Product */}
      <div className="grid gap-10 lg:grid-cols-2">

        {/* Product Image */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-md overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="h-auto max-h-[500px] w-full object-contain"
            />

            {product.discount && (
              <span className="absolute left-4 top-4 bg-black px-3 py-2 text-xs font-semibold text-white">
                -{product.discount}%
              </span>
            )}
          </div>
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">

          <p className="text-sm uppercase tracking-widest text-gray-500">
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

            <span className="text-sm text-gray-500">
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
          <p className="mt-6 max-w-xl leading-7 text-gray-600">
            {product.description}
          </p>

          <div className="my-8 border-t" />

          {/* Size */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold">
                Select Size
              </h3>

              <button className="text-sm text-gray-500 underline">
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
                      ? "border-black bg-black text-white"
                      : "border-gray-300 hover:border-black"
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

            <div className="flex w-fit items-center border border-gray-300">
              <button
                onClick={decreaseQuantity}
                className="p-3 hover:bg-gray-100"
                aria-label="Decrease quantity"
              >
                <Minus size={18} />
              </button>

              <span className="w-12 text-center font-medium">
                {quantity}
              </span>

              <button
                onClick={increaseQuantity}
                className="p-3 hover:bg-gray-100"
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
              className="border border-gray-300 p-4 transition hover:border-black"
              aria-label="Add to wishlist"
            >
              <Heart size={21} />
            </button>
          </div>

          {/* Product Information */}
          <div className="mt-10 border-t pt-6">
            <div className="flex justify-between border-b py-4">
              <span className="font-medium">
                Category
              </span>

              <span className="text-gray-500">
                {product.category}
              </span>
            </div>

            <div className="flex justify-between py-4">
              <span className="font-medium">
                Availability
              </span>

              <span className="text-gray-500">
                In Stock
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 border-t pt-12">

          <div className="mb-8">
            <p className="text-sm uppercase tracking-widest text-gray-500">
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

    </main>
  )
}

export default ProductDetails