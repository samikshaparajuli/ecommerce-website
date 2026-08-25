import SectionHeading from "./ui/SectionHeading"
import CategoryCard from "./ui/CategoryCard"
import categories from "../data/categories"

function CategorySection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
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
    </section>
  )
}

export default CategorySection