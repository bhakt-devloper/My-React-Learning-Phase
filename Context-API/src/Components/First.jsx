import React from 'react'
import Second from './Second'
import FirstChild1 from './FirstChild1'
import FirstChild2 from './FirstChild2'

const First = () => {
  return (
    <div className=' bg-white flex flex-col justify-center gap-10 rounded p-10 w-90'>
        <h1 className='text-black text-center text-xl'>This is FirstChild Component</h1>
        <div className='flex items-center justify-between gap-5'>
            <FirstChild1/>
            <FirstChild2/>
        </div>
    </div>
  )
}

export default First