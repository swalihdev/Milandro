import { createSlice } from "@reduxjs/toolkit"

const savedCart = JSON.parse(localStorage.getItem("cart")) || []

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: savedCart
  },

  reducers: {

    addToCart: (state, action) => {

  const product = action.payload

  const existingProduct = state.items.find(
    (item) => item.id === product.id
  )

  if (product.stock <= 0) {
    return
  }

  if (existingProduct) {

    if (existingProduct.quantity < product.stock) {
      existingProduct.quantity += 1
    }

  } else {

    state.items.push({
      ...product,
      quantity: 1
    })

  }
},


    increaseQuantity: (state, action) => {
  const product = state.items.find(
    (item) => item.id === action.payload
  )

  if (product && product.quantity < product.stock) {
    product.quantity += 1
  }
},
decreaseQuantity: (state, action) => {
  const product = state.items.find(
    (item) => item.id === action.payload
  )

  if (product && product.quantity > 1) {
    product.quantity -= 1
  }
},
removeFromCart: (state, action) => {
  state.items = state.items.filter(
    (item) => item.id !== action.payload
  )
},
clearCart: (state) => {
  state.items = []
}


  }
})

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} = cartSlice.actions

export default cartSlice.reducer
