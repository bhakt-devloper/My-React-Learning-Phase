import React, { useContext } from 'react'
import First from './First'
import Second from './Second'
import { MyContext } from '../Context/Context'
const Parent = () => {
    let {setToggle} = useContext(MyContext)
  return (
   <div className='bg-blue-900 flex flex-col justify-center items-center gap-10 p-2 rounded w-fit'>
         <h1 className='text-white text-2xl'>This is Parent Component</h1>
         <div className='flex flex-col lg:flex-row items-center justify-between gap-5'>
           <First/>
           <Second/>
         </div>
         <button onClick={()=>setToggle(false)} className='rounded bg-white px-3 py-2 cursor-pointer w-fit text-2xl'>Clear</button>
    </div>
  )
}

export default Parent