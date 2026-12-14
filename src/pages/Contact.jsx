import React, { useState } from "react"
import { Link } from "react-router-dom"
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi"

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  })

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!form.name.trim() || !form.email.trim() ||
        !form.subject.trim() || !form.message.trim()) {

      alert("Please fill all fields")
      return
    }

    alert("Demo message submitted successfully")

    setForm({
      name: "",
      email: "",
      subject: "",
      message: ""
    })
  }

  return (
    <div className="min-h-screen bg-[#191918] text-[#F5EFE6] px-5 md:px-20 py-10">

      <Link to="/" className="text-[#B49A70]">
        ← Back to Home
      </Link>

      {/* Heading */}

      <div className="text-center py-16">

        <p className="text-[#B49A70] tracking-[0.3em]">
          MILANDRO CUSTOMER CARE
        </p>

        <h1 className="text-4xl md:text-7xl font-serif mt-5">
          Get in Touch
        </h1>

        <p className="text-gray-400 mt-5">
          Every conversation begins with a connection.
        </p>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* Contact Information */}

        <div className="bg-[#211F1C] border border-[#B49A70]/20 p-8 rounded-2xl">

          <h2 className="text-3xl font-serif mb-5">
            Let's Connect
          </h2>

          <p className="text-gray-400 leading-relaxed mb-10">
            Have a question about our fragrances,
            collections or your order? We are here to help.
          </p>

          <div className="flex items-center gap-5 mb-8">

            <FiMail className="text-3xl text-[#B49A70]" />

            <div>
              <h3>Email</h3>
              <p className="text-gray-400">
                Customer support email coming soon
              </p>
            </div>

          </div>

          <div className="flex items-center gap-5 mb-8">

            <FiPhone className="text-3xl text-[#B49A70]" />

            <div>
              <h3>Phone</h3>
              <p className="text-gray-400">
                Support number coming soon
              </p>
            </div>

          </div>

          <div className="flex items-center gap-5">

            <FiMapPin className="text-3xl text-[#B49A70]" />

            <div>
              <h3>Location</h3>
              <p className="text-gray-400">
                Kerala, India
              </p>
            </div>

          </div>

          <img
            src="/images/about/our-story.png"
            alt="Milandro perfume"
            className="w-full rounded-xl mt-10"
          />

        </div>

        {/* Contact Form */}

        <form
          onSubmit={handleSubmit}
          className="bg-[#211F1C] border border-[#B49A70]/20 p-6 md:p-10 rounded-2xl flex flex-col gap-5"
        >

          <h2 className="text-3xl font-serif mb-5">
            Send a Message
          </h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="bg-[#191918] border border-[#B49A70]/30 p-4 rounded-lg outline-none focus:border-[#B49A70]"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="bg-[#191918] border border-[#B49A70]/30 p-4 rounded-lg outline-none focus:border-[#B49A70]"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
            className="bg-[#191918] border border-[#B49A70]/30 p-4 rounded-lg outline-none focus:border-[#B49A70]"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows={6}
            value={form.message}
            onChange={handleChange}
            className="bg-[#191918] border border-[#B49A70]/30 p-4 rounded-lg outline-none focus:border-[#B49A70]"
          />

          <button
            type="submit"
            className="bg-[#B49A70] text-black py-4 rounded-lg cursor-pointer hover:bg-[#edb259] transition"
          >
            SEND MESSAGE
          </button>

        </form>

      </div>

    </div>
  )
}

export default Contact