import SectionHeading from "./ui/SectionHeading"
import CategoryCard from "./ui/CategoryCard"
import categories from "../data/categories"

const CategorySection = () => {
  return (
    <section className="bg-[#F7F3ED] px-4 py-20 text-[#24201D] dark:bg-[#211C18] dark:text-[#F5F1EB]">
      <div className="mx-auto max-w-7xl lg:px-8">
        <SectionHeading
          eyebrow="Explore"
          title="Shop by Category"
          description="Discover styles curated for every part of your wardrobe."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              {...category}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategorySection