import React, { useContext } from 'react'
import { MyContext } from '../Context/Context'

const SecondChild2 = () => {
  //destructure data for MyContext with the help of useContext hook
    let {setToggle,setText} = useContext(MyContext)
    let text = 'SecondChild2'
  return (
    <div onClick={()=>{setToggle(true)
      setText(text)
    }} className='bg-green-900 rounded text-white py-8 px-5 cursor-pointer'>SecondChild2</div>
  )
}

export default SecondChild2