import { useState } from "react"
import products from "../data/products"
import ProductCard from "../components/ui/ProductCard"
import SectionHeading from "../components/ui/SectionHeading"
import Select from "../components/ui/Select"

const Shop = () => {
  const [category, setCategory] = useState("All")
  const [priceRange, setPriceRange] = useState("All")
  const [sortBy, setSortBy] = useState("default")

  const categories = ["All", "Men", "Women", "Shoes", "Accessories"]

  const priceOptions = [
    { value: "All", label: "All Prices" },
    { value: "under-40", label: "Under Rs. 40" },
    { value: "40-59", label: "Rs. 40 - Rs. 59" },
    { value: "60-79", label: "Rs. 60 - Rs. 79" },
  ]

  const sortOptions = [
    { value: "default", label: "Default" },
    { value: "low-high", label: "Price: Low to High" },
    { value: "high-low", label: "Price: High to Low" },
  ]

  let filteredProducts =
    category === "All"
      ? [...products]
      : products.filter((product) => product.category === category)

  // Price filter
  if (priceRange === "under-40") {
    filteredProducts = filteredProducts.filter(
      (product) => product.price < 40
    )
  }

  if (priceRange === "40-59") {
    filteredProducts = filteredProducts.filter(
      (product) => product.price >= 40 && product.price <= 59
    )
  }

  if (priceRange === "60-79") {
    filteredProducts = filteredProducts.filter(
      (product) => product.price >= 60 && product.price <= 79
    )
  }

  // Sorting
  if (sortBy === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price)
  }

  if (sortBy === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price)
  }

  return (
    <main className="mx-auto max-w-7xl bg-white px-4 py-12 text-black dark:bg-gray-950 dark:text-white lg:px-8">
      <SectionHeading
        eyebrow="Collection"
        title="Shop All Products"
        description="Discover our latest styles and everyday essentials."
      />

      {/* Filters and Sorting */}
      <div className="mb-10 flex flex-col gap-5 border-y border-gray-200 py-5 dark:border-gray-700 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">

        {/* Category */}
        <div className="flex items-center gap-3">
          <label
            htmlFor="category"
            className="text-sm font-medium"
          >
            Category
          </label>

          <Select
            id="category"
            options={categories}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>

        {/* Price */}
        <div className="flex items-center gap-3">
          <label
            htmlFor="price"
            className="text-sm font-medium"
          >
            Price
          </label>

          <Select
            id="price"
            options={priceOptions}
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
          />
        </div>

        {/* Sort */}
        <div className="flex items-center gap-3">
          <label
            htmlFor="sort"
            className="text-sm font-medium"
          >
            Sort by
          </label>

          <Select
            id="sort"
            options={sortOptions}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          />
        </div>
      </div>

      {/* Products */}
      {filteredProducts.length > 0 ? (
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <h3 className="text-xl font-semibold">
            No products found
          </h3>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Try changing your filters.
          </p>
        </div>
      )}
    </main>
  )
}

export default Shop


// import { useState } from "react"
// import products from "../data/products"
// import ProductCard from "../components/ui/ProductCard"
// import SectionHeading from "../components/ui/SectionHeading"
// import Select from "../components/ui/Select"

// function Shop() {
//   const [category, setCategory] = useState("All")
//   const [priceRange, setPriceRange] = useState("All")
//   const [sortBy, setSortBy] = useState("default")

//   const categories = ["All", "Men", "Women", "Shoes", "Accessories"]

//   let filteredProducts =
//     category === "All"
//       ? [...products]
//       : products.filter((product) => product.category === category)

//   // Price filter
//   if (priceRange === "under-40") {
//     filteredProducts = filteredProducts.filter(
//       (product) => product.price < 40
//     )
//   }

//   if (priceRange === "40-59") {
//     filteredProducts = filteredProducts.filter(
//       (product) => product.price >= 40 && product.price <= 59
//     )
//   }

//   if (priceRange === "60-79") {
//     filteredProducts = filteredProducts.filter(
//       (product) => product.price >= 60 && product.price <= 79
//     )
//   }

//   // Sorting
//   if (sortBy === "low-high") {
//     filteredProducts.sort((a, b) => a.price - b.price)
//   }

//   if (sortBy === "high-low") {
//     filteredProducts.sort((a, b) => b.price - a.price)
//   }

//   return (
//     <main className="mx-auto max-w-7xl bg-white px-4 py-12 text-black dark:bg-gray-950 dark:text-white lg:px-8">

//       <SectionHeading
//         eyebrow="Collection"
//         title="Shop All Products"
//         description="Discover our latest styles and everyday essentials."
//       />

//       {/* Filters and Sorting */}
//       <div className="mb-10 flex flex-col gap-5 border-y border-gray-200 py-5 dark:border-gray-700 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">

//         {/* Category */}
//         <div className="flex items-center gap-3">
//           <label
//             htmlFor="category"
//             className="text-sm font-medium"
//           >
//             Category
//           </label>

//           {/* <select
//             id="category"
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//             className="border border-gray-300 bg-white px-4 py-2 text-sm text-black outline-none transition focus:border-black dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus:border-white"
//           >
//             {categories.map((item) => (
//               <option
//                 key={item}
//                 value={item}
//                 className="bg-white text-black dark:bg-gray-800 dark:text-white"
//               >
//                 {item}
//               </option>
//             ))}
//           </select> */}

//           <Select  options={categories}/> 
//         </div>


    
//         <div className="flex items-center gap-3">
//           <label
//             htmlFor="price"
//             className="text-sm font-medium"
//           >
//             Price
//           </label>

//           <select
//             id="price"
//             value={priceRange}
//             onChange={(e) => setPriceRange(e.target.value)}
//             className="border border-gray-300 bg-white px-4 py-2 text-sm text-black outline-none transition focus:border-black dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus:border-white"
//           >

//             <option
//               value="All"
//               className="bg-white text-black dark:bg-gray-800 dark:text-white"
//             >
//               All Prices
//             </option>

//             <option
//               value="under-40"
//               className="bg-white text-black dark:bg-gray-800 dark:text-white"
//             >
//               Under Rs. 40
//             </option>

//             <option
//               value="40-59"
//               className="bg-white text-black dark:bg-gray-800 dark:text-white"
//             >
//               Rs. 40 - Rs. 59
//             </option>

//             <option
//               value="60-79"
//               className="bg-white text-black dark:bg-gray-800 dark:text-white"
//             >
//               Rs. 60 - Rs. 79
//             </option>
//           </select>
//         </div>

//         {/* Sort */}
//         <div className="flex items-center gap-3">
//           <label
//             htmlFor="sort"
//             className="text-sm font-medium"
//           >
//             Sort by
//           </label>

//           <select
//             id="sort"
//             value={sortBy}
//             onChange={(e) => setSortBy(e.target.value)}
//             className="border border-gray-300 bg-white px-4 py-2 text-sm text-black outline-none transition focus:border-black dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus:border-white"
//           >
//             <option
//               value="default"
//               className="bg-white text-black dark:bg-gray-800 dark:text-white"
//             >
//               Default
//             </option>

//             <option
//               value="low-high"
//               className="bg-white text-black dark:bg-gray-800 dark:text-white"
//             >
//               Price: Low to High
//             </option>

//             <option
//               value="high-low"
//               className="bg-white text-black dark:bg-gray-800 dark:text-white"
//             >
//               Price: High to Low
//             </option>
//           </select>
//         </div>
//       </div>

//       {/* Products */}
//       {filteredProducts.length > 0 ? (
//         <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
//           {filteredProducts.map((product) => (
//             <ProductCard
//               key={product.id}
//               product={product}
//             />
//           ))}
//         </div>
//       ) : (
//         <div className="py-20 text-center">
//           <h3 className="text-xl font-semibold">
//             No products found
//           </h3>

//           <p className="mt-2 text-gray-500 dark:text-gray-400">
//             Try changing your filters.
//           </p>
//         </div>
//       )}
//     </main>
//   )
// }

// export default Shop

