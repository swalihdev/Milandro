import React from "react"
import { Link } from "react-router-dom"
import { FiInstagram, FiFacebook, FiMail, FiArrowUpRight } from "react-icons/fi"

function Footer() {

  return (
    <footer className="bg-[#101010] text-[#F5EFE6] border-t border-[#B49A70]/20">


      <div className="text-center px-5 py-16 border-b border-[#B49A70]/20">

        <p className="text-[#B49A70] text-xs tracking-[0.4em] mb-5">
          THE ESSENCE OF LUXURY
        </p>

        <h2 className="font-serif text-3xl md:text-6xl">
          Fragrance is an Identity.
        </h2>

        <p className="text-gray-400 mt-5">
          Discover a scent that speaks before you do.
        </p>

        <Link
          to="/shop"
          className="inline-flex items-center gap-3 border border-[#B49A70] text-[#B49A70] px-8 py-3 mt-8 hover:bg-[#B49A70] hover:text-black transition-all duration-300 rounded-2xl"
        >
          EXPLORE NOW
          <FiArrowUpRight />
        </Link>

      </div>


      <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 px-6 md:px-16 py-16">

        

        <div className="col-span-2 lg:col-span-1">

          <h1 className="text-3xl font-serif tracking-[0.2em] text-[#B49A70]">
            MILANDRO
          </h1>

          <p className="text-gray-400 leading-relaxed mt-5 text-sm">
            More than a fragrance. An expression of
            individuality, elegance and timeless luxury.
          </p>

          <div className="flex gap-4 mt-6">

            <span className="border border-[#B49A70]/30 p-3 rounded-full text-[#B49A70]">
              <FiInstagram />
            </span>

            <span className="border border-[#B49A70]/30 p-3 rounded-full text-[#B49A70]">
              <FiFacebook />
            </span>

            <span className="border border-[#B49A70]/30 p-3 rounded-full text-[#B49A70]">
              <FiMail />
            </span>

          </div>

        </div>

        {/* Explore */}

        <div className="flex flex-col gap-4 text-sm text-gray-400">

          <h3 className="text-[#B49A70] tracking-widest mb-2">
            EXPLORE
          </h3>

          <Link to="/" className="hover:text-[#B49A70]">
            Home
          </Link>

          <Link to="/shop" className="hover:text-[#B49A70]">
            Shop
          </Link>

          <Link to="/about" className="hover:text-[#B49A70]">
            About Us
          </Link>

          <Link to="/contact" className="hover:text-[#B49A70]">
            Contact
          </Link>

        </div>

        {/* Collections */}

        <div className="flex flex-col gap-4 text-sm text-gray-400">

          <h3 className="text-[#B49A70] tracking-widest mb-2">
            COLLECTIONS
          </h3>

          <Link to="/shop" className="hover:text-[#B49A70]">
            Men's Collection
          </Link>

          <Link to="/shop" className="hover:text-[#B49A70]">
            Women's Collection
          </Link>

          <Link to="/shop" className="hover:text-[#B49A70]">
            Luxury Collection
          </Link>

        </div>

        <div className="flex flex-col gap-4 text-sm text-gray-400">

          <h3 className="text-[#B49A70] tracking-widest mb-2">
            CUSTOMER CARE
          </h3>

          <Link to="/orders" className="hover:text-[#B49A70]">
            My Orders
          </Link>

          <Link to="/wishlist" className="hover:text-[#B49A70]">
            Wishlist
          </Link>

          <Link to="/addresses" className="hover:text-[#B49A70]">
            My Addresses
          </Link>

          <Link to="/cart" className="hover:text-[#B49A70]">
            Shopping Bag
          </Link>

        </div>

      </div>

     

      <div className="border-t border-[#B49A70]/20 px-6 md:px-16 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-500">

        <p>© 2026 MILANDRO. All Rights Reserved.</p>

        <p className="text-[#B49A70] tracking-widest">
          CRAFTED FOR ELEGANCE.
        </p>

      </div>

    </footer>
  )
}

export default Footer
