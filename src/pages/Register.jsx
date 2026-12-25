import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import FormInput from "../components/ui/FormInput"

const Register = () => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.")
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    const user = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
    }

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    )

    navigate("/login")
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <div className="text-center">
        <p className="text-sm uppercase tracking-widest text-gray-500">
          Join NOVAWEAR
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Create Account
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-10 space-y-5"
      >
        {error && (
          <div className="border border-red-200 bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <FormInput
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your full name"
        />

        <FormInput
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
        />

        <FormInput
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="At least 6 characters"
          minLength={6}
        />

        <FormInput
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm your password"
        />

        <button
          type="submit"
          className="w-full bg-primary rounded-lg py-3 text-sm font-semibold text-white transition hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          Create Account
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-primary hover:underline dark:text-accent"
        >
          Login
        </Link>
      </p>
    </main>
  )
}

export default Register