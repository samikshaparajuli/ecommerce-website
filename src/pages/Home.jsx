import Hero from "../components/Hero"
import CategorySection from "../components/CategorySection"
import TrendingProducts from "../components/TrendingProducts"
import PromoBanner from "../components/PromoBanner"

const Home = () => {
  return (
    <main className="bg-[#EDE5DA] dark:bg-[#1C1714]">
      <Hero />
      <CategorySection />
      <TrendingProducts />
      <PromoBanner />
    </main>
  )
}

export default Home