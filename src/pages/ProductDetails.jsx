import React, { useState, useEffect } from "react"
import { useParams, Link ,useNavigate} from "react-router-dom"
import axios from "axios"
import { useDispatch } from "react-redux"
import { addToCart } from "../redux/cartSlice"

function ProductDetails() {
// const navigate = useNavigate()
const dispatch = useDispatch()
  const { id } = useParams()

  const [product, setProduct] = useState(null)
  const [error, setError] = useState("")

  
  function handleAddToCart() {
    dispatch(addToCart(product))
    
  }

  useEffect(() => {
    setProduct(null)
    setError("")

    axios.get(`https://milandro-api.onrender.com/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => setError("Unable to load product"))
  }, [id])

  if (error) {
    return <p>{error}</p>
  }

  if (!product) {
    return <p>Loading...</p>
  }

  return (
    <div className="min-h-screen bg-[#191918] text-[#F5EFE6] p-5 md:p-12">

      <Link to="/" className="text-[#B49A70]">
        ← Back to Home
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8">

       {/* prodect img */}

        <img
          src={product.image}
          alt={product.name}
          className="w-full aspect-square object-cover"
        />

        {/* product datas */}

        <div className="flex flex-col justify-center">

          <p className="text-[#B49A70] tracking-widest">
            MILANDRO
          </p>

          <h1 className="text-4xl md:text-6xl font-serif mt-4">
            {product.name}
          </h1>

          <p className="text-gray-400 mt-4">
            {product.category} | Eau de Parfum
          </p>

          <h2 className="text-3xl text-[#B49A70] mt-5">
            ₹{product.price}
          </h2>

          <p className="text-gray-300 leading-relaxed mt-6">
            {product.description}
          </p>

          <p className="mt-5">
            Size: {product.size}
          </p>

          <p className="mt-3">
            Rating: {product.rating} / 5
          </p>

          <p className="mt-3">
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </p>

        <button
  onClick={handleAddToCart}
  disabled={product.stock <= 0}
  className="bg-[#B49A70] text-black py-4 mt-8 tracking-widest cursor-pointer hover:bg-[#edb259] disabled:opacity-50 rounded-2xl"
>
  {product.stock > 0 ? "ADD TO BAG" : "OUT OF STOCK"}
</button>

        </div>

      </div>
    </div>
  )
}

export default ProductDetails
