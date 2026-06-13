import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  result: "empt",
}

export const whitherApiSlice = createSlice({
  name: 'wheatherApi',
  initialState,
  reducers: {
    changResult: (state, action) => {
      state.result="chang"
    },
  },
})

// Action creators are generated for each case reducer function
export const { changResult } = whitherApiSlice.actions

export default whitherApiSlice.reducer