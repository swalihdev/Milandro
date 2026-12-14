import React, { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchProducts } from "../redux/productSlice"
import ProductCard from "./ProductCard"

function Collection() {

  const dispatch = useDispatch()

  const { products, loading, error } = useSelector(
    (state) => state.products
  )

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  const menProducts = products.filter(
    (item) => item.category === "Men"
  )

  const womenProducts = products.filter(
    (item) => item.category === "Women"
  )

  const luxuryProducts = products.filter(
    (item) => item.category === "Luxury"
  )

  if (loading) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

 return (
  <section className="bg-[#191918] text-[#F5EFE6] px-4 md:px-12 py-16">

    <p className="text-center text-[#B49A70] tracking-widest text-sm">
      DISCOVER YOUR SIGNATURE
    </p>

    <h1 className="text-3xl md:text-5xl font-serif text-center mt-3 mb-10">
      Men's Collection
    </h1>

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">

      {menProducts.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}

    </div>

    <h1 className="text-3xl md:text-5xl font-serif text-center mt-20 mb-10">
      Women's Collection
    </h1>

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">

      {womenProducts.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}

    </div>

    <h1 className="text-3xl md:text-5xl font-serif text-center mt-20 mb-10">
      Luxury Collection
    </h1>

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">

      {luxuryProducts.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}

    </div>

  </section>
)
}

export default Collection
