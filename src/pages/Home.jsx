import Hero from "../components/Hero"
import CategorySection from "../components/CategorySection"
import TrendingProducts from "../components/TrendingProducts"
import PromoBanner from "../components/PromoBanner"

function Home() {
  return (
    <main>
      <Hero />
      <CategorySection />
      <TrendingProducts />
      <PromoBanner />
    </main>
  )
}

export default Home