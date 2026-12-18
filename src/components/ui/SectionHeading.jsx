const SectionHeading = ({ eyebrow, title, description }) => {
  return (
    <div className="mb-10">
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
          {eyebrow}
        </p>
      )}

      <h2 className="mt-2 text-3xl font-bold md:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 max-w-2xl text-gray-600">
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading