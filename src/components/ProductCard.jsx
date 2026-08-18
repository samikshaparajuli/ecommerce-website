import { Link } from "react-router-dom"
import { Heart, ShoppingBag } from "lucide-react"

function ProductCard({ product }) {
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
          className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-sm transition hover:scale-105"
          aria-label={`Add ${product.name} to wishlist`}
        >
          <Heart size={18} />
        </button>

        <button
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