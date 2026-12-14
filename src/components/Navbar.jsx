import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { logoutUser } from "../redux/authSlice"
import { FiShoppingBag, FiHeart, FiMenu, FiX, FiPackage, FiMapPin } from "react-icons/fi"

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  function handleLogout() {
    localStorage.removeItem("user")
    dispatch(logoutUser())
    navigate("/")
  }

  const cartItems = useSelector((state) => state.cart.items)

const cartCount = cartItems.reduce(
  (total, item) => total + item.quantity, 0
)

const wishlistItems = useSelector(
  (state) => state.wishlist.items
)

const wishlistCount = wishlistItems.length
  return (
<nav className="absolute top-0 left-0 w-full z-50 bg-transparent text-[#F5EFE6]">
      <div className="flex items-center justify-between px-5 md:px-10 py-5">

       {/* logo */}

        <Link to="/" className="text-xl sm:text-2xl font-serif tracking-widest text-[#B49A70]">
          MILANDRO
        </Link>

       

        <div className="hidden md:flex items-center gap-8 text-sm">

          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>

        </div>

        <div className="icons flex items-center gap-2 sm:gap-5">

<Link to="/wishlist" className="relative">
  <FiHeart className="text-xl" />

  {wishlistCount > 0 && (
    <span className="absolute -top-2 -right-2 bg-[#B49A70] text-black text-xs w-4 h-4 rounded-full flex items-center justify-center">
      {wishlistCount}
    </span>
  )}
</Link>

          <Link to="/cart" className="relative">
  <FiShoppingBag size={22} />

  {cartCount > 0 && (
    <span className="absolute -top-2 -right-2 bg-[#B49A70] text-black text-xs w-5 h-5 rounded-full flex items-center justify-center">
      {cartCount}
    </span>
  )}
</Link>

          {isLoggedIn && (
            <Link to="/orders">
              <FiPackage className="text-xl" />
            </Link>
          )}

          {isLoggedIn && (
            <Link to="/addresses" aria-label="My addresses" title="My addresses">
              <FiMapPin className="text-xl" />
            </Link>
          )}

          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="hidden md:block text-[#B49A70] cursor-pointer"
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="hidden md:block text-[#B49A70]">
              Login
            </Link>
          )}

          
{/* mobile menu buton */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden cursor-pointer"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <FiX size={25} /> : <FiMenu size={25} />}
          </button>

        </div>

      </div>

      {/*mobile routigs*/}

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-5 px-5 pb-6">

          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>

          <Link to="/shop" onClick={() => setMenuOpen(false)}>Shop</Link>

          <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>

          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>

          {isLoggedIn ? (
            <button onClick={() => {
              handleLogout()
              setMenuOpen(false)
            }} className="text-left text-[#B49A70]">
              Logout
            </button>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              Login
            </Link>
          )}

        </div>
      )}

    </nav>
  )
}

export default Navbar
