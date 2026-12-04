import React, { useState } from 'react'
import "./Counter.css"
const Counter = () => {
  let [count, setcount] = useState(0);
  return (
    <div className='flex flex-col items-center bg-white px-2.5 py-2.5 rounded-[10px]'>

      <h1 className='text-2xl m-0 text-blue-900'>Counter</h1>
      <h1 className='text-2xl m-0 text-blue-900'>{count} </h1>
      <div className=" flex items-center gap-2.5 mt-1.5">
        <button className='px-2.5 py-1 bg-blue-900 rounded-[10px] text-white border-0 text-[10px]' onClick={() => setcount(count + 1)}>Increase</button>
        <button className='px-2.5 py-1 bg-blue-900 rounded-[10px] text-white border-0 text-[10px]' onClick={() => setcount(0)}>Reset</button>
        <button className='px-2.5 py-1 bg-blue-900 rounded-[10px] text-white border-0 text-[10px]' onClick={() => setcount(count - 1)}>Decrease</button>
      </div>
    </div>
  )
}

export default Counter
