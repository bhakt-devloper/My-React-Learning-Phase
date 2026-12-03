import React, { useState } from 'react'
import "./Counter.css"
const Counter = () => {
  let [count , setcount] =useState(0);
  return (
    <div className='box'>
      <div className="display">
        <h1>Counter</h1>
        <h1>{count}</h1>
      </div>
      <div className="btn">
        <button onClick={()=>setcount(count+1)}>Increase</button>
        <button onClick={()=>setcount(0)}>Reset</button>
        <button onClick={()=>setcount(count-1)}>Decrease</button>
      </div>
    </div>
  )
}

export default Counter
