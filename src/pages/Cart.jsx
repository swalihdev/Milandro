import React from "react"
import { Link } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from "../redux/cartSlice"

function Cart() {
const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)
const totalPrice = cartItems.reduce(
  (total, item) => total + item.price * item.quantity, 0
)
  return (
    <div className="min-h-screen bg-[#191918] text-[#F5EFE6] p-5 md:p-12 max-md:p-4">

      <Link to="/" className="text-[#B49A70]">
        ← Continue Shopping
      </Link>

      <h1 className="text-3xl md:text-5xl font-serif text-center my-10 text-[#eca22c] max-md:my-6">
        Your Shopping Bag
      </h1>

      {cartItems.length === 0 ? (

        <p className="text-center text-gray-400">
          Your bag is empty
        </p>

      ) : (

        cartItems.map((item) => (

          <div
            key={item.id}
            className="flex items-center gap-5 border-b border-[#B49A70]/30 py-6 max-md:flex-col max-md:items-stretch max-md:gap-4 max-md:py-5 max-md:break-words"
          >

            <img
              src={item.image}
              alt={item.name}
              className="w-24 md:w-40 aspect-square object-cover rounded-lg max-md:w-32 max-md:max-w-full max-md:shrink-0"
            />

            <div>
              <h2 className="text-xl md:text-2xl font-serif">
                {item.name}
              </h2>

              <p className="text-gray-400 mt-2">
                {item.size}
              </p>

              <p className="text-[#B49A70] mt-2">
                ₹{item.price}
              </p>
<div className="flex items-center gap-4 mt-4 max-md:flex-wrap max-md:gap-3">

  <button
    onClick={() => dispatch(decreaseQuantity(item.id))}
    disabled={item.quantity <= 1}
    className="border border-[#B49A70] w-9 h-9 rounded cursor-pointer hover:bg-[#B49A70] hover:text-black disabled:opacity-40 max-md:shrink-0"
  >
    -
  </button>

  <span>{item.quantity}</span>

  <button
    onClick={() => dispatch(increaseQuantity(item.id))}
    disabled={item.quantity >= item.stock}
    className="border border-[#B49A70] w-9 h-9 rounded cursor-pointer hover:bg-[#B49A70] hover:text-black disabled:opacity-40 max-md:shrink-0"
  >
    +
  </button>

  <button
  onClick={() => dispatch(removeFromCart(item.id))}
  className="text-sm text-red-400 mt-4 hover:underline cursor-pointer max-md:mt-0"
>
  Remove
</button>
<p className="text-[#B49A70] mt-3 font-semibold max-md:basis-full max-md:mt-0">
  Subtotal: ₹{item.price * item.quantity}
</p>

</div>
            </div>
          </div>

        ))

      )}

{cartItems.length > 0 && (

  <div className="w-full md:max-w-md md:ml-auto mt-10 p-6 bg-[#211F1C] border border-[#B49A70]/30 rounded-xl max-md:min-w-0 max-md:mt-2 max-md:p-4">

    <h2 className="text-2xl font-serif mb-6">
      Order Summary
    </h2>

    <div className="flex justify-between mb-4 max-md:flex-wrap max-md:gap-2 max-md:break-all">
      <p>Subtotal</p>
      <p>₹{totalPrice}</p>
    </div>

    <div className="flex justify-between mb-4 max-md:flex-wrap max-md:gap-2 max-md:break-all">
      <p>Delivery</p>
      <p className="text-[#B49A70]">FREE</p>
    </div>

    <hr className="border-[#B49A70]/30 my-5" />

    <div className="flex justify-between text-xl font-semibold max-md:flex-wrap max-md:gap-2 max-md:break-all">
      <p>Total</p>
      <p className="text-[#B49A70]">₹{totalPrice}</p>
    </div>

    <Link
      to="/checkout"
      className="block text-center w-full bg-[#B49A70] text-black py-4 mt-6 rounded-lg hover:bg-[#edb259] transition max-md:px-2"
    >
      PROCEED TO CHECKOUT
    </Link>

  </div>

)}

    </div>
  )
}

export default Cart
