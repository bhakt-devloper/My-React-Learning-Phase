import React, { useContext } from 'react'
import { MyContext } from '../Context/Context'

const FirstChild1 = () => {
  //destructure data for MyContext with the help of useContext hook
    let {setToggle,setText} = useContext(MyContext)
    let text = 'FirstChild1'
  return (
    <div onClick={()=>{setToggle(true)
      setText(text)
    }} className='bg-red-900 rounded text-white p-8 cursor-pointer'>FirstChild1</div>
  )
}

export default FirstChild1