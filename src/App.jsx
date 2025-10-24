import { useDispatch, useSelector } from "react-redux"
import { decrement, increment, incrementByAmount, reset } from "./redux/counterSlice"
import { useState } from "react"

function App() {
  const[amount,setAmount]=useState(0)
  
const {count}=useSelector(state=>state.counterReducer)

const dispatch= useDispatch()

const handleIncrementAmount=()=>{
  if(amount){
    // dispatch
    dispatch(incrementByAmount(+amount))
  }else{
    alert("Please Enter an Amount.....!!!")
  }
}
  return (
    <>
      <div>

        <h1 className="text-center mt-5">Counter App</h1>

        <div style={{marginLeft:"350px"}} className=" w-50 text-center mt-5 p-5 border border-white rounded">

          <h1 style={{fontSize:"100px"}}>{count}</h1>

          <div className="m-5 d-flex justify-content-between align-items-center">

            <button className="btn btn-warning" onClick={()=>dispatch(decrement())}>Decrement</button>

            <button className="btn btn-danger" onClick={()=>dispatch(reset())}>Reset</button>

            <button className="btn btn-success" onClick={()=>dispatch(increment())}>Increment</button>
          </div>

          <div className="d-flex justify-content-between align-items-center">

            <input onChange={e=>setAmount(e.target.value)} className="m-3 form-control" type="text" placeholder="Enter amount to be incremented" />

            <button onClick={handleIncrementAmount} className="btn btn-primary ms-3">Increment by Amount</button>

          </div>
        </div>
      </div>
    </>
  )
}

export default App
