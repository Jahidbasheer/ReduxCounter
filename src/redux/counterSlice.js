import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name:"counter",
    initialState:{
        count:0
    },
    reducers:{
        increment:(state)=>{
            state.count++
        },
        decrement:(state)=>{
            state.count--
        },
        reset:(state)=>{
            return{...state,count:0}
        },
        incrementByAmount:(state,abc)=>{
            state.count+=abc.payload
        }
    }
})

export const {increment}=counterSlice.actions
export default counterSlice.reducer
export const {decrement}=counterSlice.actions
export const {reset,incrementByAmount}=counterSlice.actions
