import React, { useState } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { useDispatch, useSelector, useStore } from "react-redux"
import axios from "axios"
import { clearCart } from "../redux/cartSlice"

function Payment() {

  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const store = useStore()

  const cartItems = useSelector((state) => state.cart.items)
  const order = location.state && location.state.order

  const [loading, setLoading] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("Mock Online Payment")
  const [message, setMessage] = useState("")
  const [orderSaved, setOrderSaved] = useState(
    Boolean(location.state && location.state.orderSaved)
  )

  function cartMatchesOrder() {
   
    
    const currentCart = store.getState().cart.items
    const currentUser = store.getState().auth.user

    if (!order || !Array.isArray(order.products) ||
        !currentUser || currentUser.id !== order.userId ||
        currentCart.length === 0 ||
        currentCart.length !== order.products.length) {
      return false
    }

    for (const item of currentCart) {
      const orderItem = order.products.find(
        (product) => product.id === item.id
      )

      if (!orderItem || orderItem.quantity !== item.quantity ||
          orderItem.price !== item.price) {
        return false
      }
    }

    return true
  }

  async function checkStock() {
    const updatedProducts = []

    // Check latest stock before payment and again before saving the order.
    for (const item of order.products) {
      const response = await axios.get(
        `https://milandro-api.onrender.com/products/${item.id}`
      )

      const product = response.data

      if (product.stock < item.quantity) {
        setMessage(`${item.name} has insufficient stock`)
        return null
      }

      updatedProducts.push({
        id: item.id,
        stock: product.stock - item.quantity
      })
    }

    return updatedProducts
  }

  async function handlePayment() {
    if (loading || orderSaved) {
      return
    }

    setMessage("")
    setLoading(true)
    let orderWasSaved = false

    try {
      if (!cartMatchesOrder()) {
        setMessage("Your cart or account has changed. Please return to Checkout.")
        return
      }

      const availableStock = await checkStock()

      if (!availableStock) {
        return
      }

      if (!cartMatchesOrder()) {
        setMessage("Your cart or account has changed. Please return to Checkout.")
        return
      }

      await new Promise((resolve) => setTimeout(resolve, 2000))

      if (paymentMethod === "Mock Online Payment") {
        const paymentSuccess = Math.random() > 0.2

        if (!paymentSuccess) {
          setMessage("Payment failed. Please try again.")
          return
        }
      }

      if (!cartMatchesOrder()) {
        setMessage("Your cart or account has changed. Please return to Checkout.")
        return
      }

      const updatedProducts = await checkStock()

      if (!updatedProducts) {
        return
      }

      if (!cartMatchesOrder()) {
        setMessage("Your cart or account has changed. Please return to Checkout.")
        return
      }

      let paymentStatus = "Pending"

      if (paymentMethod === "Mock Online Payment") {
        paymentStatus = "Paid"
      }

      const paymentOrder = {
        ...order,
        paymentMethod: paymentMethod,
        paymentStatus: paymentStatus,
        status: "Pending"
      }

      // Save order.
      await axios.post("https://milandro-api.onrender.com/orders", paymentOrder)
      orderWasSaved = true
      setOrderSaved(true)

      // Keep the saved-order flag if this payment page is refreshed.
      navigate("/payment", {
        replace: true,
        state: { order: order, orderSaved: true }
      })

      // Update stock.
      for (const item of updatedProducts) {
        await axios.patch(
          `https://milandro-api.onrender.com/products/${item.id}`,
          {
            stock: item.stock
          }
        )
      }

      dispatch(clearCart())
      setMessage("Order placed successfully")
      alert("Order placed successfully")
      navigate("/orders", { replace: true })

    } catch (error) {
      console.log(error)

      if (orderWasSaved) {
        setMessage("Your order was saved, but stock could not be fully updated. Do not pay again. Please check My Orders.")
      } else {
        setMessage("Unable to place your order. Please try again.")
      }

    } finally {
      setLoading(false)
    }
  }

  if (cartItems.length === 0 && !loading && !orderSaved) {
    return <Navigate to="/shop" replace />
  }

  if (!order || !Array.isArray(order.products) || order.products.length === 0) {
    return <Navigate to="/checkout" replace />
  }

  return (
    <div className="min-h-screen bg-[#191918] text-[#F5EFE6] px-4 md:px-12 py-10">
      <div className="max-w-xl mx-auto">

        {!loading && !orderSaved && (
          <Link to="/checkout" className="text-[#B49A70]">
            ← Back to Checkout
          </Link>
        )}

        <h1 className="text-3xl md:text-5xl font-serif text-center my-8">
          Secure Payment
        </h1>

        <p className="text-center text-gray-400 mb-6">
          Simulated payment only. No real money is charged.
          Do not enter card numbers, CVV, UPI PIN or banking details.
        </p>

        <div className="bg-[#211F1C] border border-[#B49A70]/30 p-5 md:p-8 rounded-2xl">

          <div className="flex justify-between gap-4 mb-4">
            <p>Subtotal</p>
            <p>₹{order.subtotal}</p>
          </div>

          <div className="flex justify-between gap-4 mb-4">
            <p>Discount ({order.discountPercent}%)</p>
            <p>-₹{order.discount}</p>
          </div>

          <div className="flex justify-between gap-4 mb-4">
            <p>Delivery</p>
            <p>FREE</p>
          </div>

          <div className="flex justify-between gap-4 text-xl border-t border-gray-600 pt-4">
            <p>Final Total</p>
            <p className="text-[#B49A70]">₹{order.totalPrice}</p>
          </div>

          <fieldset disabled={loading || orderSaved} className="mt-8">
            <legend className="text-xl mb-4">Payment Method</legend>

            <label className="flex items-center gap-3 border border-[#B49A70] p-4 rounded-2xl mb-3 cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                value="Mock Online Payment"
                checked={paymentMethod === "Mock Online Payment"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="accent-[#B49A70]"
              />
              Mock Online Payment
            </label>

            <label className="flex items-center gap-3 border border-[#B49A70] p-4 rounded-2xl cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                value="Cash on Delivery"
                checked={paymentMethod === "Cash on Delivery"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="accent-[#B49A70]"
              />
              Cash on Delivery
            </label>
          </fieldset>

          <p role="status" aria-live="polite" className="text-[#B49A70] mt-5 text-sm">
            {message}
          </p>

          {orderSaved && !loading && (
            <div className="mt-4">
              <p className="text-gray-400 text-sm mb-3">
                This order has already been saved. Please check My Orders before placing another order.
              </p>
              <Link to="/orders" className="text-[#B49A70] underline">
                Check My Orders
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={handlePayment}
            disabled={loading || orderSaved}
            className="w-full bg-[#B49A70] text-black py-4 mt-6 rounded-2xl cursor-pointer hover:bg-[#edb259] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "PROCESSING..." : "Pay Now"}
          </button>

        </div>
      </div>
    </div>
  )
}

export default Payment
