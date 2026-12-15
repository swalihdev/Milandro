import React, { useState, useEffect } from "react"
import axios from "axios"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

function Orders() {

  const [orders, setOrders] = useState([])

  const user = useSelector((state) => state.auth.user)

  useEffect(() => {

    axios.get(`https://milandro-api.onrender.com/orders?userId=${user.id}`)
      .then((res) => setOrders(res.data))
      .catch((error) => console.log(error))

  }, [user.id])

  return (
    <div className="min-h-screen bg-[#191918] text-[#F5EFE6] p-4 md:p-12">

      <Link to="/" className="text-[#B49A70]">
        ← Continue Shopping
      </Link>

      <h1 className="text-3xl font-serif my-8">
        My Orders
      </h1>

      {orders.length === 0 ? (

        <p className="text-gray-400">
          No orders found
        </p>

      ) : (

        orders.map((order) => (

          <div
            key={order.id}
            className="bg-[#211F1C] p-4 md:p-6 rounded-xl mb-6"
          >

            <p>Order ID: {order.id}</p>

            <p className="text-gray-400 mt-2">
              Date: {new Date(order.date).toLocaleDateString()}
            </p>

            <p className="text-[#B49A70] mt-2">
              Status: {order.status}
            </p>

            {order.products.map((item) => (

              <div
                key={item.id}
                className="flex items-center gap-4 border-b border-gray-700 py-5"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded"
                />

                <div>
                  <h2>{item.name}</h2>
                  <p>Quantity: {item.quantity}</p>
                  <p>₹{item.price * item.quantity}</p>
                </div>

              </div>

            ))}

            <p className="mt-4">
              Payment: {order.paymentMethod}
            </p>

            <h2 className="text-xl text-[#B49A70] mt-3">
              Total: ₹{order.totalPrice}
            </h2>

          </div>

        ))

      )}

    </div>
  )
}

export default Orders
