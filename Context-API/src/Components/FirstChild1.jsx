import React, { useContext } from 'react'
import { MyContext } from '../Context/Context'

const FirstChild1 = () => {
    let {setToggle,setText} = useContext(MyContext)
    let text = 'FirstChild1'
  return (
    <div onClick={()=>{setToggle(true)
      setText(text)
    }} className='bg-red-900 rounded text-white p-10 cursor-pointer'>FirstChild1</div>
  )
}

export default FirstChild1