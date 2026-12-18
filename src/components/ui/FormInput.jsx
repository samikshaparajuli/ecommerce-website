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
      <label className="text-sm font-medium">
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
        className="mt-2 w-full border border-gray-300 px-4 py-3 outline-none focus:border-black"
      />
    </div>
  )
}

export default FormInput