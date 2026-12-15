import React, { useState,useEffect } from "react"
import { useSelector } from "react-redux"
import { Link, useNavigate, Navigate } from "react-router-dom"
import axios from "axios"

function Checkout() {

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [city, setCity] = useState("")
  const [state, setState] = useState("")
  const [pincode, setPincode] = useState("")

  const [coupon, setCoupon] = useState("")
  const [discountPercent, setDiscountPercent] = useState(0)
  const [couponMessage, setCouponMessage] = useState("")

  const [addresses, setAddresses] = useState([])
const [selectedAddress, setSelectedAddress] = useState(null)

 const navigate = useNavigate()


  const cartItems = useSelector((state) => state.cart.items)

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const discount = Number(
    (totalPrice * discountPercent / 100).toFixed(2)
  )

  const finalTotal = Number(
    (totalPrice - discount).toFixed(2)
  )

  function applyCoupon(couponCode) {
  const code = couponCode.trim().toUpperCase()
  setCoupon(code)
    if (code === "MILANDRO10") {
      setDiscountPercent(10)
      setCouponMessage("Coupon applied successfully")
    }

    else if (code === "WELCOME20") {
      setDiscountPercent(20)
      setCouponMessage("Coupon applied successfully")
    }

    else if (code === "SWALIH") {
      setDiscountPercent(15)
      setCouponMessage("Coupon applied successfully")
    }

    else {
      setDiscountPercent(0)
      setCouponMessage("Invalid coupon code")
    }
  }

  function removeCoupon() {
    setCoupon("")
    setDiscountPercent(0)
    setCouponMessage("")
  }

 function handleProceedToPayment() {

    if (!name.trim() || !phone.trim() || !address.trim() ||
        !city.trim() || !state.trim() || !pincode.trim()) {

      alert("Please fill all fields")
      return
    }

    if (!/^\d{10}$/.test(phone)) {
      alert("Please enter a valid phone number")
      return
    }

    if (!/^\d{6}$/.test(pincode)) {
      alert("Please enter a valid pincode")
      return
    }

    if (cartItems.length === 0) {
      alert("Your bag is empty")
      return
    }

   const order = {
  userId: user.id,
  name: name,
  phone: phone,
  address: address,
  city: city,
  state: state,
  pincode: pincode,
  products: cartItems,
  subtotal: totalPrice,
  discount: discount,
  discountPercent: discountPercent,
  totalPrice: finalTotal,
  paymentMethod: "Cash on Delivery",
  status: "Pending",
  date: new Date().toISOString()
}

navigate("/payment", {
  state: { order: order }
})
  }
const user = useSelector((state) => state.auth.user)

useEffect(() => {
  if (user) {
    axios.get(`https://milandro-api.onrender.com/addresses?userId=${user.id}`)
      .then((res) => {
        setAddresses(res.data)

        const defaultAddress = res.data.find(
          (item) => item.isDefault === true
        )

        if (defaultAddress) {
          selectAddress(defaultAddress)
        }
      })
      .catch((error) => console.log(error))
  }
}, [user])




  if (cartItems.length === 0) {
    return <Navigate to="/shop" replace />
  }

    
  function selectAddress(item) {
    setSelectedAddress(item.id)

  setName(item.name)
  setPhone(item.phone)
  setAddress(item.address)
  setCity(item.city)
  setState(item.state)
  setPincode(item.pincode)
}

  return (
    <div className="min-h-screen bg-[#191918] text-[#F5EFE6] p-6 md:p-12">

      <Link to="/cart" className="text-[#B49A70]">
        ← Back to Cart
      </Link>

      <h1 className="text-3xl font-serif my-8">
        Checkout
      </h1>

      {cartItems.length === 0 ? (

        <p>Your bag is empty</p>

      ) : (

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Delivery Details */}

          <div className="bg-[#211F1C] p-6 rounded-xl">

            <h2 className="text-2xl mb-6">
              Delivery Details
            </h2>
            <div className="mb-6">

  <h3 className="text-[#B49A70] mb-4">
    Saved Addresses
  </h3>

  {addresses.map((item) => (

    <label
      key={item.id}
      className={`mb-3 flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors ${selectedAddress === item.id ? "border-[#B49A70]" : "border-[#B49A70]/30"}`}
    >
      <input
        type="radio"
        name="deliveryAddress"
        checked={selectedAddress === item.id}
        onChange={() => selectAddress(item)}
        className="w-4 h-4 accent-[#B49A70]"
      />
      <span className="min-w-0 break-words">
        <span className="block">{item.name}</span>
        {item.isDefault && (
          <span className="text-xs text-[#B49A70]">DEFAULT</span>
        )}
        <span className="block">{item.address}</span>
        <span className="block">{item.city}, {item.state}</span>
        <span className="block">{item.pincode}</span>
        <span className="block">{item.phone}</span>
      </span>
    </label>

  ))}

  <Link to="/addresses" className="text-[#B49A70]">
    + Manage Addresses
  </Link>

</div>

            {/* Manual edits clear the saved address selection. */}
            <form className="flex flex-col gap-4" onChange={() => setSelectedAddress(null)}>

              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border border-gray-600 p-3 rounded-2xl"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="border border-gray-600 p-3 rounded-2xl"
              />

              <textarea
                placeholder="Delivery Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="border border-gray-600 p-3 rounded-2xl"
              />

              <input
                type="text"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="border border-gray-600 p-3 rounded-2xl"
              />

              <input
                type="text"
                placeholder="State"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="border border-gray-600 p-3 rounded-2xl"
              />

              <input
                type="text"
                placeholder="Pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="border border-gray-600 p-3 rounded-2xl"
              />

            </form>

          </div>

          {/* Order Summary */}

          <div className="bg-[#211F1C] p-6 rounded-xl">

            <h2 className="text-2xl mb-6">
              Order Summary
            </h2>

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="flex justify-between border-b border-gray-700 py-4"
              >

                <div>
                  <h3>{item.name}</h3>
                  <p className="text-gray-400">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p>
                  ₹{item.price * item.quantity}
                </p>

              </div>

            ))}

            <div className="flex justify-between mt-5">
              <p>Subtotal</p>
              <p>₹{totalPrice}</p>
            </div>

            <div className="flex justify-between mt-5">
              <p>Delivery</p>
              <p>FREE</p>
            </div>

            <div className="mt-6">

              <div className="flex flex-wrap gap-2">

                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="flex-1 min-w-0 border border-gray-600 p-3 rounded-2xl"
                />

                <button
                  type="button"
                  onClick={() => applyCoupon(coupon)}
                  className="bg-[#B49A70] text-black px-5 py-3 rounded cursor-pointer rounded-2xl"
                >
                  APPLY
                </button>

              </div>
              <div className="mt-5 border border-[#B49A70]/30 p-4 rounded-2xl">

  <h3 className="text-[#B49A70] mb-4">
    Available Offers
  </h3>

  <div className="flex justify-between items-center mb-4">
    <div>
      <p>MILANDRO10</p>
      <p className="text-sm text-gray-400">Get 10% OFF</p>
    </div>

    <button
      onClick={() => applyCoupon("MILANDRO10")}
      className="text-[#B49A70] cursor-pointer"
    >
      APPLY
    </button>
  </div>

  <div className="flex justify-between items-center mb-4">
    <div>
      <p>WELCOME20</p>
      <p className="text-sm text-gray-400">Get 20% OFF</p>
    </div>

    <button
      onClick={() => applyCoupon("WELCOME20")}
      className="text-[#B49A70] cursor-pointer "
    >
      APPLY
    </button>
  </div>

  <div className="flex justify-between items-center">
    <div>
      <p>SWALIH</p>
      <p className="text-sm text-gray-400">Get 15% OFF</p>
    </div>

    <button
      onClick={() => applyCoupon("SWALIH")}
      className="text-[#B49A70] cursor-pointer"
    >
      APPLY
    </button>
  </div>

</div>

              <p className="text-[#B49A70] mt-2 text-sm">
                {couponMessage}
              </p>

              {discountPercent > 0 && (
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-red-400 text-sm mt-2 cursor-pointer"
                >
                  Remove Coupon
                </button>
              )}

            </div>

            <div className="flex justify-between mt-5">
              <p>Discount ({discountPercent}%)</p>
              <p>-₹{discount}</p>
            </div>

            <div className="flex justify-between text-xl mt-5">
              <p>Total</p>
              <p className="text-[#B49A70]">
                ₹{finalTotal}
              </p>
            </div>

            <h3 className="text-xl mt-8 mb-4">
              Payment Method
            </h3>

            <div className="border border-[#B49A70] p-4 rounded-2xl">
              Choose your payment method on the next page.
            </div>

           <button
  type="button"
  onClick={handleProceedToPayment}
  className="w-full bg-[#B49A70] text-black py-4 mt-6 rounded cursor-pointer hover:bg-[#edb259] disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl"
>
  PROCEED TO PAYMENT
</button>

          </div>

        </div>

      )}

    </div>
  )
}

export default Checkout
