
import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import ProductCard from "../components/ui/ProductCard"
import products from "../data/products"

const SearchResultsContent = ({ query }) => {
  const [sortBy, setSortBy] = useState("default")

  // Load recent searches and include the current search
  const [recentSearches] = useState(() => {
    const searchTerm = query.toLowerCase().trim()

    const savedSearches =
      JSON.parse(localStorage.getItem("recentSearches")) || []

    if (!searchTerm) {
      return savedSearches
    }

    return [
      searchTerm,
      ...savedSearches.filter((item) => item !== searchTerm),
    ].slice(0, 5)
  })

  // Save recent searches to LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "recentSearches",
      JSON.stringify(recentSearches)
    )
  }, [recentSearches])

  // Filter and sort products
  const searchResults = useMemo(() => {
    const searchTerm = query.toLowerCase().trim()

    if (!searchTerm) {
      return []
    }

    let results = products.filter((product) => {
      const productName = product.name.toLowerCase()
      const productCategory = product.category.toLowerCase()

      return (
        productName.includes(searchTerm) ||
        productCategory === searchTerm
      )
    })

    if (sortBy === "low-high") {
      results = [...results].sort((a, b) => a.price - b.price)
    }

    if (sortBy === "high-low") {
      results = [...results].sort((a, b) => b.price - a.price)
    }

    return results
  }, [query, sortBy])

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">

      {/* Heading */}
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

        {/* Recently Searched Products */}
        {recentSearches.length > 0 && (
          <div className="mt-6">
            <p className="mb-3 text-sm font-medium">
              Recently searched
            </p>

            <div className="flex flex-wrap gap-2">
              {recentSearches.map((search) => (
                <span
                  key={search}
                  className="rounded-full border border-gray-300 px-3 py-1 text-sm text-gray-600"
                >
                  {search}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Sorting */}
        <div className="mt-6 flex items-center justify-between">
          <span className="text-sm text-gray-500">
            Sort products
          </span>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 px-4 py-2 text-sm outline-none"
          >
            <option value="default">Default</option>
            <option value="low-high">
              Price: Low to High
            </option>
            <option value="high-low">
              Price: High to Low
            </option>
          </select>
        </div>
      </div>

      {/* Results */}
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

// Read the search query from the URL
const SearchResults = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get("q") || ""

  return <SearchResultsContent key={query} query={query} />
}

export default SearchResults
