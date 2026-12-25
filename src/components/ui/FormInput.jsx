const FormInput = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = true,
  minLength,
}) => {
  return (
    <div>
      <label className="text-sm font-medium text-text">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        minLength={minLength}
        className="mt-2 w-full border border-gray-300 bg-white px-4 py-3 rounded-lg outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 transition"
      />
    </div>
  )
}

export default FormInput