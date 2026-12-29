import React, { useContext } from 'react'
import { MyContext } from '../Context/Context'

const SecondChild2 = () => {
    let {setToggle,setText} = useContext(MyContext)
    let text = 'SecondChild2'
  return (
    <div onClick={()=>{setToggle(true)
      setText(text)
    }} className='bg-green-900 rounded text-white p-10 cursor-pointer'>SecondChild2</div>
  )
}

export default SecondChild2