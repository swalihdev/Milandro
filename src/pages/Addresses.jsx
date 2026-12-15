import React, { useState, useEffect } from "react"
import axios from "axios"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

// Load only this user's addresses and keep one address as the default.
async function fetchAddresses(userId, defaultId) {
  const response = await axios.get(`https://milandro-api.onrender.com/addresses?userId=${userId}`)
  const savedAddresses = response.data.filter(item => item.userId === userId)

  if (savedAddresses.length > 0) {
    let defaultAddress = savedAddresses.find(item => item.id === defaultId)
    if (!defaultAddress) {
      defaultAddress = savedAddresses.find(item => item.isDefault)
    }
    if (!defaultAddress) {
      defaultAddress = savedAddresses[0]
    }

    // Clear other defaults before marking the chosen address.
    for (let index = 0; index < savedAddresses.length; index++) {
      const item = savedAddresses[index]
      if (item.isDefault && item.id !== defaultAddress.id) {
        await axios.patch(`https://milandro-api.onrender.com/addresses/${item.id}`, { isDefault: false })
        item.isDefault = false
      }
    }
    if (!defaultAddress.isDefault) {
      await axios.patch(`https://milandro-api.onrender.com/addresses/${defaultAddress.id}`, { isDefault: true })
      defaultAddress.isDefault = true
    }
  }

  return savedAddresses
}

function Addresses() {
  const user = useSelector(store => store.auth.user)
  // null means addresses have not loaded successfully; [] means none are saved.
  const [addresses, setAddresses] = useState(null)
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  })
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)

  // Keep another user's addresses hidden when the logged-in user changes.
  let visibleAddresses = []
  if (addresses !== null) {
    visibleAddresses = addresses.filter(item => user && item.userId === user.id)
  }

  // Load the new user's list and ignore responses after leaving or changing users.
  useEffect(() => {
    let cancelled = false

    async function loadAddresses() {
      setAddresses(null)
      setLoading(true)
      resetForm()
      try {
        if (user) {
          const savedAddresses = await fetchAddresses(user.id)
          if (!cancelled) {
            setAddresses(savedAddresses)
          }
        }
      } catch {
        if (!cancelled) {
          alert("Could not load addresses. Please refresh and try again.")
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadAddresses()
    return () => { cancelled = true }
  }, [user])

  // Update the form field using its input name.
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  // Clear the form and leave edit mode.
  function resetForm() {
    setForm({ name: "", phone: "", address: "", city: "", state: "", pincode: "" })
    setEditId(null)
  }

  // Validate the fields, then add or update an address.
  async function handleSave(event) {
    event.preventDefault()
    if (!user || busy || loading || addresses === null) {
      return
    }

    const details = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pincode: form.pincode.trim()
    }

    if (!details.name || !details.phone || !details.address ||
        !details.city || !details.state || !details.pincode) {
      alert("Please fill all fields.")
      return
    }

    // Check each number's length and make sure every character is a digit.
    if (details.phone.length !== 10) {
      alert("Phone number must contain exactly 10 digits.")
      return
    }
    for (let index = 0; index < details.phone.length; index++) {
      if (details.phone[index] < "0" || details.phone[index] > "9") {
        alert("Phone number must contain only digits.")
        return
      }
    }
    if (details.pincode.length !== 6) {
      alert("Pincode must contain exactly 6 digits.")
      return
    }
    for (let index = 0; index < details.pincode.length; index++) {
      if (details.pincode[index] < "0" || details.pincode[index] > "9") {
        alert("Pincode must contain only digits.")
        return
      }
    }

    if (editId !== null && !visibleAddresses.find(item => item.id === editId)) {
      alert("You can only edit your own addresses.")
      return
    }

    setBusy(true)
    try {
      if (editId !== null) {
        await axios.patch(`https://milandro-api.onrender.com/addresses/${editId}`, details)
      } else {
        await axios.post("https://milandro-api.onrender.com/addresses", {
          ...details,
          userId: user.id,
          isDefault: visibleAddresses.length === 0
        })
      }
      resetForm()
      setAddresses(await fetchAddresses(user.id))
    } catch {
      alert("Could not save or reload addresses. Please refresh and try again.")
    } finally {
      setBusy(false)
    }
  }

  // Copy a saved address into the form and remember only its id.
  function handleEdit(savedAddress) {
    if (!user || busy || savedAddress.userId !== user.id) {
      return
    }
    setForm({
      name: savedAddress.name,
      phone: savedAddress.phone,
      address: savedAddress.address,
      city: savedAddress.city,
      state: savedAddress.state,
      pincode: savedAddress.pincode
    })
    setEditId(savedAddress.id)
  }

  // Choose the default address using the same checks as a normal reload.
  async function handleSetDefault(savedAddress) {
    if (!user || busy || savedAddress.userId !== user.id) {
      return
    }
    setBusy(true)
    try {
      setAddresses(await fetchAddresses(user.id, savedAddress.id))
    } catch {
      alert("Could not update the default address. Please refresh and try again.")
    } finally {
      setBusy(false)
    }
  }

  // Confirm deletion, then let the reload choose a replacement default.
  async function handleDelete(savedAddress) {
    if (!user || busy || savedAddress.userId !== user.id) {
      return
    }
    if (!window.confirm("Delete this address?")) {
      return
    }

    setBusy(true)
    try {
      await axios.delete(`https://milandro-api.onrender.com/addresses/${savedAddress.id}`)
      if (editId === savedAddress.id) {
        resetForm()
      }
      setAddresses(await fetchAddresses(user.id))
    } catch {
      alert("Could not delete or update addresses. Please refresh and try again.")
    } finally {
      setBusy(false)
    }
  }

  let formTitle = "Add New Address"
  let saveButtonText = "Save Address"
  if (editId !== null) {
    formTitle = "Edit Address"
    saveButtonText = "Update Address"
  }
  if (busy) {
    saveButtonText = "Please wait..."
  }

  return (
    <div className="min-h-screen bg-[#191918] px-4 py-8 text-[#F5EFE6] sm:px-6 md:p-12">
      <div className="mx-auto max-w-5xl">
        <Link to="/shop" className="text-sm text-[#B49A70] transition-colors hover:text-[#edb259]">&larr; Continue Shopping</Link>
        <header className="mb-8 mt-8 border-b border-[#B49A70]/20 pb-6">
          <p className="mb-2 text-xs tracking-[0.3em] text-[#B49A70]">MILANDRO</p>
          <h1 className="font-serif text-3xl sm:text-4xl">My Addresses</h1>
          <p className="mt-3 text-sm text-[#F5EFE6]/60">Keep your delivery details in one place.</p>
        </header>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
          <form onSubmit={handleSave} className="min-w-0 rounded-2xl border border-[#B49A70]/20 bg-[#211F1C] p-5 sm:p-7">
            <h2 className="mb-6 font-serif text-2xl text-[#B49A70]">{formTitle}</h2>
            <fieldset disabled={busy || loading || addresses === null} className="min-w-0 space-y-5 disabled:opacity-60">
              <div>
                <label htmlFor="address-name" className="mb-2 block text-sm">Full Name</label>
                <input id="address-name" type="text" name="name" autoComplete="name" required
                  value={form.name} onChange={handleChange} placeholder="Full Name"
                  className="w-full min-w-0 rounded-lg border border-[#B49A70]/25 bg-[#191918] px-4 py-3 outline-none transition-colors placeholder:text-[#F5EFE6]/35 focus:border-[#B49A70] focus:ring-1 focus:ring-[#B49A70]" />
              </div>
              <div>
                <label htmlFor="address-phone" className="mb-2 block text-sm">Phone Number</label>
                <input id="address-phone" type="tel" name="phone" autoComplete="tel" inputMode="numeric" maxLength={10} required
                  value={form.phone} onChange={handleChange} placeholder="10-digit phone number"
                  className="w-full min-w-0 rounded-lg border border-[#B49A70]/25 bg-[#191918] px-4 py-3 outline-none transition-colors placeholder:text-[#F5EFE6]/35 focus:border-[#B49A70] focus:ring-1 focus:ring-[#B49A70]" />
              </div>
              <div>
                <label htmlFor="address-street" className="mb-2 block text-sm">Address</label>
                <textarea id="address-street" name="address" autoComplete="street-address" rows={3} required
                  value={form.address} onChange={handleChange} placeholder="House number, street and area"
                  className="w-full min-w-0 resize-y rounded-lg border border-[#B49A70]/25 bg-[#191918] px-4 py-3 outline-none transition-colors placeholder:text-[#F5EFE6]/35 focus:border-[#B49A70] focus:ring-1 focus:ring-[#B49A70]" />
              </div>
              <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="address-city" className="mb-2 block text-sm">City</label>
                  <input id="address-city" type="text" name="city" autoComplete="address-level2" required
                    value={form.city} onChange={handleChange} placeholder="City"
                    className="w-full min-w-0 rounded-lg border border-[#B49A70]/25 bg-[#191918] px-4 py-3 outline-none transition-colors placeholder:text-[#F5EFE6]/35 focus:border-[#B49A70] focus:ring-1 focus:ring-[#B49A70]" />
                </div>
                <div className="min-w-0">
                  <label htmlFor="address-state" className="mb-2 block text-sm">State</label>
                  <input id="address-state" type="text" name="state" autoComplete="address-level1" required
                    value={form.state} onChange={handleChange} placeholder="State"
                    className="w-full min-w-0 rounded-lg border border-[#B49A70]/25 bg-[#191918] px-4 py-3 outline-none transition-colors placeholder:text-[#F5EFE6]/35 focus:border-[#B49A70] focus:ring-1 focus:ring-[#B49A70]" />
                </div>
              </div>
              <div>
                <label htmlFor="address-pincode" className="mb-2 block text-sm">Pincode</label>
                <input id="address-pincode" type="text" name="pincode" autoComplete="postal-code" inputMode="numeric" maxLength={6} required
                  value={form.pincode} onChange={handleChange} placeholder="6-digit pincode"
                  className="w-full min-w-0 rounded-lg border border-[#B49A70]/25 bg-[#191918] px-4 py-3 outline-none transition-colors placeholder:text-[#F5EFE6]/35 focus:border-[#B49A70] focus:ring-1 focus:ring-[#B49A70]" />
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <button type="submit" className="min-w-0 flex-1 cursor-pointer rounded-lg bg-[#B49A70] px-5 py-3 font-medium text-[#191918] transition-colors hover:bg-[#edb259] disabled:cursor-not-allowed">
                  {saveButtonText}
                </button>
                {editId !== null && (
                  <button type="button" onClick={resetForm} className="cursor-pointer rounded-lg border border-[#B49A70]/40 px-5 py-3 text-[#B49A70] transition-colors hover:border-[#edb259] hover:text-[#edb259]">Cancel</button>
                )}
              </div>
            </fieldset>
          </form>

          <section aria-label="Saved addresses" aria-busy={loading || busy} className="min-w-0 space-y-4">
            <h2 className="mb-5 font-serif text-2xl">Saved Addresses</h2>
            {loading && <p role="status" className="py-4 text-sm text-[#F5EFE6]/60">Loading addresses...</p>}
            {!loading && addresses !== null && visibleAddresses.length === 0 && (
              <div className="rounded-2xl border border-dashed border-[#B49A70]/30 bg-[#211F1C] px-5 py-10 text-center">
                <p className="font-serif text-xl text-[#B49A70]">No saved addresses yet</p>
                <p className="mt-2 text-sm text-[#F5EFE6]/60">Add your first delivery address using the form.</p>
              </div>
            )}
            {!loading && visibleAddresses.map(savedAddress => (
              <article key={savedAddress.id} className="min-w-0 break-words rounded-2xl border border-[#B49A70]/20 bg-[#211F1C] p-5 transition-colors hover:border-[#B49A70]/50 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <h3 className="min-w-0 font-serif text-xl">{savedAddress.name}</h3>
                  {savedAddress.isDefault && <span className="rounded-full border border-[#B49A70]/40 bg-[#B49A70]/10 px-3 py-1 text-[10px] font-medium tracking-widest text-[#B49A70]">DEFAULT</span>}
                </div>
                <p className="text-sm text-[#F5EFE6]/70">{savedAddress.phone}</p>
                <p className="mt-3 whitespace-pre-line leading-relaxed">{savedAddress.address}</p>
                <p className="mt-1 text-sm text-[#F5EFE6]/70">{savedAddress.city}, {savedAddress.state} - {savedAddress.pincode}</p>
                <div className="mt-5 flex flex-wrap gap-3 border-t border-[#B49A70]/15 pt-4">
                  <button type="button" disabled={busy} onClick={() => handleEdit(savedAddress)}
                    className="cursor-pointer rounded-lg border border-[#B49A70]/40 px-4 py-2 text-sm text-[#B49A70] transition-colors hover:border-[#edb259] hover:text-[#edb259] disabled:cursor-not-allowed disabled:opacity-50">Edit</button>
                  <button type="button" disabled={busy} onClick={() => handleDelete(savedAddress)}
                    className="cursor-pointer rounded-lg border border-red-300/30 px-4 py-2 text-sm text-red-300 transition-colors hover:bg-red-300/10 disabled:cursor-not-allowed disabled:opacity-50">Delete</button>
                  {!savedAddress.isDefault && (
                    <button type="button" disabled={busy} onClick={() => handleSetDefault(savedAddress)}
                      className="cursor-pointer rounded-lg bg-[#B49A70] px-4 py-2 text-sm font-medium text-[#191918] transition-colors hover:bg-[#edb259] disabled:cursor-not-allowed disabled:opacity-50">Set as Default</button>
                  )}
                </div>
              </article>
            ))}
          </section>
        </div>
      </div>
    </div>
  )
}

export default Addresses
