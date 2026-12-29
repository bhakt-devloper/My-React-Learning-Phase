import React, { useContext } from 'react'
import { MyContext } from '../Context/Context'

const SecondChild1 = () => {
  let {setToggle,setText} = useContext(MyContext)
  let text = 'SecondChild1'
  return (
    <div onClick={()=>{setToggle(true)
      setText(text)}} className='bg-red-900 rounded text-white p-10 cursor-pointer'>SecondChild1</div>
  )
}

export default SecondChild1