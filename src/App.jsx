import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Shop from "./pages/Shop"
import ProductDetails from "./pages/ProductDetails"
import CategoryProducts from "./pages/CategoryProducts"
import SearchResults from "./pages/SearchResults"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import OrderConfirmation from "./pages/OrderConfirmation"
import Wishlist from "./pages/Wishlist"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import Orders from "./pages/Orders"
import ProtectedRoute from "./components/ProtectedRoute"
import MainLayout from "./layout/MainLayout";
import ScrollToTop from "./components/ScrollToTop"
import NotFound from "./pages/NotFound"

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <MainLayout>
        <Routes>

          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/category/:categoryName" element={<CategoryProducts />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route path="/cart" element={<ProtectedRoute><Cart /> </ProtectedRoute>} />
          <Route path="/checkout" element={<ProtectedRoute><Checkout /> </ProtectedRoute>} />
          <Route path="/order-confirmation" element={<ProtectedRoute> <OrderConfirmation /> </ProtectedRoute>} />
          <Route path="/wishlist" element={<ProtectedRoute><Wishlist /> </ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /> </ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute><Orders /> </ProtectedRoute>} />
            
         {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}

export default App

