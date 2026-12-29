import React, { useContext } from 'react'
import { MyContext } from '../Context/Context'

const FirstChild2 = () => {
  //destructure data for MyContext with the help of useContext hook
  let {setToggle,setText} = useContext(MyContext)
  let text = 'FirstChild2'
  return (
    <div onClick={()=>{setToggle(true)
      setText(text)}} className='bg-green-900 rounded text-white p-8 cursor-pointer'>FirstChild2</div>
  )
}

export default FirstChild2