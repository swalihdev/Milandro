import React, { Suspense } from "react"
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import ProtectedRoute from "./components/ProtectedRoute"
import Loading from "./components/Loading"

const Login = React.lazy(() => import("./pages/Login"))
const Signup = React.lazy(() => import("./pages/Signup"))
const Checkout = React.lazy(() => import("./pages/Checkout"))
const Wishlist = React.lazy(() => import("./pages/Wishlist"))
const Orders = React.lazy(() => import("./pages/Orders"))
const ProductDetails = React.lazy(() => import("./pages/ProductDetails"))
const Cart = React.lazy(() => import("./pages/Cart"))
const Shop = React.lazy(() => import("./pages/Shop"))
const Payment = React.lazy(() => import("./pages/Payment"))
const Addresses = React.lazy(() => import("./pages/Addresses"))
const About = React.lazy(() => import("./pages/About"))
const Contact = React.lazy(() => import("./pages/Contact"))

function App() {
  return (
    <div>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route
            path="/addresses"
            element={
              <ProtectedRoute>
                <Addresses />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment"
            element={
              <ProtectedRoute>
                <Payment />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/wishlist"
            element={
              <ProtectedRoute>
                <Wishlist />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </div>
  )
}

export default App

