import { useMemo } from "react"
import { useSearchParams } from "react-router-dom"
import ProductCard from "../components/ProductCard"
import products from "../data/products"

function SearchResults() {
  const [searchParams] = useSearchParams()

  const query = searchParams.get("q") || ""

  const searchResults = useMemo(() => {
    const searchTerm = query.toLowerCase().trim()

    if (!searchTerm) {
      return []
    }

    return products.filter((product) => {
      return (
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
      )
    })
  }, [query])

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">

      {/* Page Heading */}
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-gray-500">
          Search
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Search results for "{query}"
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          {searchResults.length} product
          {searchResults.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* Search Results */}
      {searchResults.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {searchResults.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="flex min-h-[300px] flex-col items-center justify-center border border-gray-200 text-center">
          <h2 className="text-xl font-semibold">
            No products found
          </h2>

          <p className="mt-2 max-w-md text-sm text-gray-500">
            We couldn't find any products matching "{query}".
            Try searching for something else.
          </p>
        </div>
      )}

    </main>
  )
}

export default SearchResults