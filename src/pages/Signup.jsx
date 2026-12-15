import React from "react"
import { Link,useNavigate } from "react-router-dom"
import { useState } from "react"
import axios from "axios"

function Signup() {
 
 const [name, setName] = useState("")
 const [email, setEmail] = useState("")
 const [password, setPassword] = useState("")
 const [confirmPassword, setConfirmPassword] = useState("")
 const navigate = useNavigate()

  async function handleSignup(e) {
  e.preventDefault()

  if (!name.trim() || !email.trim() || !password || !confirmPassword) {
    alert("Please fill all fields")
    return
  }

  if (password.length < 6) {
    alert("Password must contain at least 6 characters")
    return
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match")
    return
  }

  try {
    const res = await axios.get(
      `https://milandro-api.onrender.com/users?email=${encodeURIComponent(email.trim().toLowerCase())}`
    )

    if (res.data.length > 0) {
      alert("Email already registered")
      return
    }

    await axios.post("https://milandro-api.onrender.com/users", {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password
    })

    alert("Signup successful")
    navigate("/login")

  } catch (error) {
    console.log(error)
    alert("Something went wrong")
  }
}
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#191918] text-[#F5EFE6]">

      {/* imge */}

      <div className="w-full md:w-1/2">

       <img
  src="/images/auth/signup.png"
  alt="MILANDRO perfume bottle on a stone pedestal in warm golden light"
  
  className="w-full h-[250px] md:h-screen object-cover"
/>

      </div>

     {/* form */}

      <div className="w-full md:w-1/2 flex items-center justify-center p-8">

        <div className="w-full max-w-md">

      
          <h1 className="text-4xl font-serif tracking-widest text-[#B49A70] text-center mb-2">
            MILANDRO
          </h1>

          <p className="text-sm text-center text-gray-400 mb-10">
            Define Your Presence.
          </p>

          

          <h2 className="text-3xl font-serif mb-2">
            Create Account
          </h2>

          <p className="text-gray-400 text-sm mb-8">
            Discover your signature fragrance.
          </p>

         

          <form 
          onSubmit={handleSignup}
          className="flex flex-col gap-5">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-4 bg-transparent border border-[#B49A70]/40 outline-none focus:border-[#B49A70] rounded-2xl"
              onChange={(e)=>setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-4 bg-transparent border border-[#B49A70]/40 outline-none focus:border-[#B49A70] rounded-2xl"
              onChange={(e)=>setEmail(e.target.value)}

            />

            <input
              type="password"
              placeholder="Password"
              className="w-full p-4 bg-transparent border border-[#B49A70]/40 outline-none focus:border-[#B49A70] rounded-2xl"
              onChange={(e)=>setPassword(e.target.value)}
            />

            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full p-4 bg-transparent border border-[#B49A70]/40 outline-none focus:border-[#B49A70] rounded-2xl"
              onChange={(e)=>setConfirmPassword(e.target.value)}
            />

            <button
              type="submit"
              className="w-full bg-[#B49A70] text-[#191918] py-4 font-semibold tracking-widest hover:bg-[#edb259] transition cursor-pointer rounded-2xl"
            >
              SIGN UP
            </button>

          </form>  

          <p className="text-center text-sm text-gray-400 mt-6">
            Already have an account?

            <Link
              to="/login"
              className="text-[#B49A70] ml-2 hover:underline"
            >
              Login
            </Link>

          </p>

        </div>

      </div>

    </div>
  )
}

export default Signup
