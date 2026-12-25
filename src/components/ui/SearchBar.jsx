import { Search } from "lucide-react"
import products from "../../data/products"
import { Link } from "react-router-dom"

const SearchBar = ({
  searchTerm,
  setSearchTerm,
  onSubmit,
}) => {
  const suggestions =
    searchTerm.trim().length > 0
      ? products
          .filter((product) =>
            `${product.name} ${product.category}`
              .toLowerCase()
              .includes(searchTerm.toLowerCase())
          )
          .slice(0, 5)
      : []

  return (
    <div className="relative w-[90px] shrink-0 sm:w-28 md:w-32 lg:w-40">

      <form
        onSubmit={onSubmit}
        className="flex w-full items-center border-b border-border"
      >
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="min-w-0 flex-1 px-1 py-1 text-xs outline-none sm:text-sm"
        />

        <button
          type="submit"
          aria-label="Search"
          className="shrink-0"
        >
          <Search size={17} />
        </button>
      </form>

      {/* Search Suggestions */}
      {suggestions.length > 0 && (
        <div className="absolute left-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-lg bg-white border border-border shadow-lg dark:bg-gray-900 dark:border-gray-700">

          {suggestions.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              onClick={() => setSearchTerm("")}
              className="block border-b border-border px-4 py-3 text-sm transition last:border-b-0 hover:bg-accent dark:border-gray-700 dark:hover:bg-primary-dark"
            >
              <p className="font-medium text-gray-900 dark:text-white">
                {product.name}
              </p>

              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {product.category}
              </p>
            </Link>
          ))}

        </div>
      )}

    </div>
  )
}

export default SearchBar