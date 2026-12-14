import React from "react"
import { Link } from "react-router-dom"

function Hero() {
  return (
    <section className="relative bg-[#191918]">

      {/* Desktop Image */}

      <img
        src="/images/banners/hero.png"
        alt="Milandro Luxury Perfume"
        className="hidden md:block w-full h-screen object-cover"
      />

      {/* Mobile Image */}

      <img
        src="/images/banners/hero-mobile.png"
        alt="Milandro Luxury Perfume"
        className="block md:hidden w-full h-auto"
      />

      {/* Hero Content */}

      <div className="absolute bottom-0 left-0 w-full h-2/5 bg-gradient-to-t from-black/90 to-transparent md:hidden">
      </div>

      <div className="absolute bottom-10 md:bottom-auto md:top-1/2 md:-translate-y-1/2 w-full md:w-1/2 px-6 md:px-16 text-center md:text-left text-[#F5EFE6]">

        <p className="text-xs md:text-sm tracking-widest mb-4">
          DEFINE YOUR PRESENCE
        </p>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif">
          Memories in
          <br />
          <span className="text-[#B49A70] italic">
            Every Drop.
          </span>
        </h1>

        <p className="text-sm md:text-base mt-5 text-gray-300">
          Discover your signature fragrance.
        </p>

        <Link
          to="/shop"
          className="inline-block mt-6 border border-[#B49A70] px-8 py-3 text-sm tracking-widest hover:bg-[#B49A70] hover:text-black transition rounded-2xl"
        >
          SHOP NOW →
        </Link>

      </div>

    </section>
  )
}

export default Hero

