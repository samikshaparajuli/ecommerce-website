import products from "../data/products"
import ProductCard from "./ui/ProductCard"
import SectionHeading from "./ui/SectionHeading"

const TrendingProducts = () => {
  const trendingProducts = products.slice(0, 4)

  return (
    <section className="bg-[#F1ECE5] px-4 py-20 text-[#24201D] dark:bg-[#1C1714] dark:text-[#F5F1EB] lg:px-8">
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

