import React, { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchProducts } from "../redux/productSlice"
import ProductCard from "../components/ProductCard"
import { Link } from "react-router-dom"

function Shop() {

  const dispatch = useDispatch()

  const { products, loading, error } = useSelector(
    (state) => state.products
  )

  const [category, setCategory] = useState("All")
  const [search, setSearch] = useState("")

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  const filteredProducts = products.filter((item) => {

    const matchCategory =
      category === "All" || item.category === category

    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchCategory && matchSearch
  })

  if (loading) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  return (
    <div className="min-h-screen bg-[#191918] text-[#F5EFE6] px-4 md:px-12 py-10">

      <Link to="/" className="text-[#B49A70]">
        ← Back to Home
      </Link>

      <h1 className="text-4xl md:text-6xl font-serif text-center mt-8">
        Our Collection
      </h1>

      <p className="text-center text-[#B49A70] mt-3">
        Discover Your Signature Scent
      </p>

      <input
        type="search"
        placeholder="Search perfumes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="block w-full max-w-md mx-auto mt-8 border border-[#B49A70] p-3 rounded-2xl"
      />

      <div className="flex flex-wrap justify-center gap-3 my-8">

        {["All", "Men", "Women", "Luxury"].map((item) => (

          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`px-5 py-2 border border-[#B49A70] rounded-2xl cursor-pointer ${
              category === item
                ? "bg-[#B49A70] text-black"
                : "text-[#B49A70]"
            }`}
          >
            {item}
          </button>

        ))}

      </div>

      <p className="text-gray-400 mb-5">
        {filteredProducts.length} Products
      </p>

      {filteredProducts.length === 0 ? (

        <p className="text-center text-gray-400">
          No products found
        </p>

      ) : (

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">

          {filteredProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}

        </div>

      )}

    </div>
  )
}

export default Shop

