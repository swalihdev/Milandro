import React from "react"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import ProductCard from "../components/ProductCard"

function Wishlist() {

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  )

  return (
    <div className="min-h-screen bg-[#191918] text-[#F5EFE6] p-6 md:p-12">

      <Link to="/" className="text-[#B49A70]">
        ← Continue Shopping
      </Link>

      <h1 className="text-3xl font-serif mt-8 mb-8">
        My Wishlist ({wishlistItems.length})
      </h1>

      {wishlistItems.length === 0 ? (

        <p className="text-gray-400 text-center">
          Your wishlist is empty
        </p>

      ) : (

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

          {wishlistItems.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}

        </div>

      )}

    </div>
  )
}

export default Wishlist
