import React from "react"
import { Link } from "react-router-dom"

function About() {
  return (
    <div className="bg-[#191918] text-[#F5EFE6] min-h-screen">

      {/* hero */}


      <section className="relative h-[60vh] md:h-[85vh]">

        <img
          src="/images/about/about-hero.png"
         
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center px-5">

          <p className="text-[#B49A70] tracking-[0.4em] mb-5">
            THE ESSENCE OF LUXURY
          </p>

          <h1 className="text-4xl md:text-7xl font-serif">
            The Art of Fragrance
          </h1>

          <p className="mt-5 text-lg md:text-xl">
            More Than a Scent. An Identity.
          </p>

        </div>

        <Link
          to="/"
          className="absolute top-5 left-5 text-[#F5EFE6]"
        >
          ← Back to Home
        </Link>

      </section>


      {/* Our Story */}

      <section className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 px-6 md:px-20 py-20">

        <img
          src="/images/about/our-story.png"
          alt="Milandro signature perfume"
          className="w-full rounded-xl"
        />

        <div>

          <p className="text-[#B49A70] tracking-widest">
            OUR STORY
          </p>

          <h2 className="text-3xl md:text-5xl font-serif mt-4 mb-6">
            Luxury Begins With a Scent.
          </h2>

          <p className="text-gray-300 leading-relaxed">
            MILANDRO is inspired by the belief that every
            fragrance tells a story. Our collections bring
            together elegance, individuality and timeless
            sophistication.
          </p>

          <p className="text-gray-300 leading-relaxed mt-4">
            We believe perfume is more than an accessory.
            It is an expression of who you are.
          </p>

        </div>

      </section>


      {/* Our Craft */}

      <section className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 px-6 md:px-20 py-16 bg-[#211F1C]">

        <div>

          <p className="text-[#B49A70] tracking-widest">
            OUR CRAFT
          </p>

          <h2 className="text-3xl md:text-5xl font-serif mt-4 mb-6">
            Inspired by Nature.
            Defined by Elegance.
          </h2>

          <p className="text-gray-300 leading-relaxed">
            From the richness of oud to the softness of
            roses and the warmth of amber, our fragrance
            collection celebrates distinctive scent
            experiences.
          </p>

        </div>

        <img
          src="/images/about/our-craft.png"
          alt="Fragrance ingredients"
          className="w-full rounded-xl"
        />

      </section>


      {/* value */}

      <section className="px-6 md:px-20 py-20 text-center">

        <p className="text-[#B49A70] tracking-widest">
          THE MILANDRO PHILOSOPHY
        </p>

        <h2 className="text-4xl font-serif mt-4 mb-12">
          What Defines Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="border border-[#B49A70]/30 p-8 rounded-xl hover:border-[#B49A70] transition">

            <h3 className="text-2xl text-[#B49A70] font-serif mb-4">
              Quality
            </h3>

            <p className="text-gray-400">
              Attention to every detail.
            </p>

          </div>

          <div className="border border-[#B49A70]/30 p-8 rounded-xl hover:border-[#B49A70] transition">

            <h3 className="text-2xl text-[#B49A70] font-serif mb-4">
              Elegance
            </h3>

            <p className="text-gray-400">
              Timeless beauty in every bottle.
            </p>

          </div>

          <div className="border border-[#B49A70]/30 p-8 rounded-xl hover:border-[#B49A70] transition">

            <h3 className="text-2xl text-[#B49A70] font-serif mb-4">
              Individuality
            </h3>

            <p className="text-gray-400">
              A fragrance that reflects you.
            </p>

          </div>

        </div>

      </section>


      {/* Call To Action */}

      <section className="bg-[#211F1C] text-center px-6 py-20">

        <h2 className="text-3xl md:text-5xl font-serif mb-5">
          Discover Your Signature Scent
        </h2>

        <p className="text-gray-400 mb-8">
          Find the fragrance that tells your story.
        </p>

        <Link
          to="/shop"
          className="inline-block bg-[#B49A70] text-black px-8 py-4 rounded hover:bg-[#edb259] transition"
        >
          EXPLORE COLLECTION
        </Link>

      </section>

    </div>
  )
}

export default About