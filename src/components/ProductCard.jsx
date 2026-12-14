import React from "react"
import { Link,useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { addToCart } from "../redux/cartSlice"
import { toggleWishlist } from "../redux/wishlistSlice"
import { FaHeart, FaRegHeart } from "react-icons/fa"



function ProductCard({ product }) {
const dispatch = useDispatch()
const navigate = useNavigate()

function handleAddToCart() {
  dispatch(addToCart(product))
 
}

const wishlistItems = useSelector(
  (state) => state.wishlist.items
)

const isLoggedIn = useSelector(
  (state) => state.auth.isLoggedIn
)

const isWishlisted = wishlistItems.some(
  (item) => item.id === product.id
)

function handleWishlist() {
  if (!isLoggedIn) {
    navigate("/login")
    return
  }

  dispatch(toggleWishlist(product))
}

  return (
    <div className="relative bg-[#211F1C] border border-[#B49A70]/20 p-3 md:p-5 rounded-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#B49A70]">
<button
  onClick={handleWishlist}
  className="absolute top-3 right-3 md:top-5 md:right-5 text-xl cursor-pointer"
>
  {isWishlisted ? (
    <FaHeart className="text-[#B49A70]" />
  ) : (
    <FaRegHeart className="text-[#B49A70]" />
  )}
</button>
<Link to={`/product/${product.id}`}>
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className="w-full aspect-square object-cover"
      />
</Link>
<Link to={`/product/${product.id}`}>
      <h2 className="text-xl font-serif mt-4">
        {product.name}
      </h2>
</Link>
      <p className="text-sm text-gray-400 mt-2">
        {product.size}
      </p>

      <p className="text-[#B49A70] text-lg mt-2">
        ₹{product.price}
      </p>

    
<button
  onClick={handleAddToCart}
  disabled={product.stock <= 0}
  className="w-full border border-[#B49A70] text-[#B49A70] py-2.5 mt-4 text-sm tracking-wider rounded-md hover:bg-[#B49A70] hover:text-black transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed "
>
 {product.stock > 0 ? "ADD TO BAG" : "OUT OF STOCK"}
</button>
      
      

    </div>
  )
}

export default ProductCard
