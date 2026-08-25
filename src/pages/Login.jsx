import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import FormInput from "../components/ui/FormInput"

function Login() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: "",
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

    const savedUser =
      JSON.parse(localStorage.getItem("user")) || null

    if (!savedUser) {
      setError("No account found. Please register first.")
      return
    }

    if (
      formData.email !== savedUser.email ||
      formData.password !== savedUser.password
    ) {
      setError("Invalid email or password.")
      return
    }

    localStorage.setItem("isLoggedIn", "true")

    navigate("/dashboard")
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <div className="text-center">
        <p className="text-sm uppercase tracking-widest text-gray-500">
          Welcome Back
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Login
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
          placeholder="Enter your password"
          minLength={6}
        />

        <button
          type="submit"
          className="w-full bg-black py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          Login
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-semibold text-black hover:underline"
        >
          Create one
        </Link>
      </p>
    </main>
  )
}

export default Login