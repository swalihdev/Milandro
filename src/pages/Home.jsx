import React from "react"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Collection from "../components/Collection"
import Footer from "../components/Footer"

function Home() {
  return (
    <div>
      <div className="relative">
        <Navbar />
        <Hero />
      </div>
        <Collection />
        <Footer/>
    </div>
  )
}

export default Home