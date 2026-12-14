import { createSlice } from "@reduxjs/toolkit"
const savedUser = JSON.parse(localStorage.getItem("user"))

const authSlice = createSlice({
  name: "auth",
 
 initialState: {
  user: savedUser,
  isLoggedIn: savedUser !== null
},
  

  reducers: {
    loginUser: (state, action) => {
      state.user = action.payload
      state.isLoggedIn = true
    },

    logoutUser: (state) => {
      state.user = null
      state.isLoggedIn = false
    }
  }
})

export const { loginUser, logoutUser } = authSlice.actions

export default authSlice.reducer