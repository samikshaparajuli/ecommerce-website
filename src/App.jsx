import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Shop from "./pages/Shop"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import ProductDetails from "./pages/ProductDetails"
import CategoryProducts from "./pages/CategoryProducts"
import SearchResults from "./pages/SearchResults"
import Cart from "./pages/Cart"
import Checkout from "./pages/CheckOut"
import OrderConfirmation from "./pages/OrderConfirmation"
import Wishlist from "./pages/Wishlist"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import ProtectedRoute from "./components/ProtectedRoute"
function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/category/:categoryName"
         element={<CategoryProducts />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation"
         element={<OrderConfirmation />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute>
        <Dashboard /> </ProtectedRoute>} />
          </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App