import { Search } from "lucide-react"

function SearchBar({
  searchTerm,
  setSearchTerm,
  onSubmit,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex items-center border-b border-gray-300"
    >
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-32 px-1 py-1 text-sm outline-none lg:w-40"
      />

      <button
        type="submit"
        aria-label="Search"
      >
        <Search size={19} />
      </button>
    </form>
  )
}

export default SearchBar