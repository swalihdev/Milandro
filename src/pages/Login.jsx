import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"
import { useDispatch } from "react-redux"
import { loginUser } from "../redux/authSlice"




function Login() {
const [email,setEmail]=useState("")
const[password,setpassword]=useState("")
const dispatch = useDispatch()
const navigate = useNavigate()


async function handleLogin(e) {
  e.preventDefault()

  if (!email.trim() || !password) {
    alert("Please fill all fields")
    return
  }

  try {
    const res = await axios.get("https://milandro-api.onrender.com/users", {
      params: {
        email: email.trim().toLowerCase()
      }
    })

    const user = res.data.find((item) => item.password === password)

    if (!user) {
      alert("Invalid email or password")
      return
    }

   const userData = {
  id: user.id,
  name: user.name,
  email: user.email
}

localStorage.setItem("user", JSON.stringify(userData))

dispatch(loginUser(userData))

navigate("/")

  } catch (error) {
    console.log(error)
    alert("Something went wrong")
  }
}

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#191918] text-[#F5EFE6]">

     {/* img */}

      <div className="w-full md:w-1/2">
        <img
          src="/images/auth/login.png"
          alt="MILANDRO perfume bottle on black marble with gold accents"
          className="w-full h-[250px] md:h-screen object-cover"
        />
      </div>

     
      <div className="w-full md:w-1/2 flex items-center justify-center p-8">

        <div className="w-full max-w-md">

          <h1 className="text-4xl font-serif tracking-widest text-[#B49A70] text-center mb-2">
            MILANDRO
          </h1>

          <p className="text-sm text-center text-gray-400 mb-10">
            Define Your Presence.
          </p>

          <h2 className="text-3xl font-serif mb-2">
            Welcome Back
          </h2>

          <p className="text-gray-400 text-sm mb-8">
            Sign in to discover your signature fragrance.
          </p>
{/* form */}
          <form 
          onSubmit={handleLogin}
          className="flex flex-col gap-5">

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
             onChange={(e)=>setpassword(e.target.value)}
            />

            <button
              type="submit"
              className="w-full bg-[#B49A70] text-[#191918] py-4 font-semibold tracking-widest hover:bg-[#edb259] transition cursor-pointer rounded-2xl"
            >
              LOGIN
            </button>

          </form>

          <p className="text-center text-sm text-gray-400 mt-6">
            Don't have an account?

            <Link
              to="/signup"
              className="text-[#B49A70] ml-2 hover:underline"
            >
              Sign Up
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Login
