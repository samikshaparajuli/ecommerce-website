import products from "../data/products"
import ProductCard from "./ui/ProductCard"
import SectionHeading from "./ui/SectionHeading"

function TrendingProducts() {
  const trendingProducts = products.slice(0, 4)

  return (
    <section className="bg-gray-50 px-4 py-20 text-black dark:bg-gray-950 dark:text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Popular Now"
          title="Trending Products"
          description="Explore some of our most-loved pieces."
        />

        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {trendingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrendingProducts