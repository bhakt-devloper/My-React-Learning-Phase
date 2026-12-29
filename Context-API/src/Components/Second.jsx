import React from 'react'
import Third from './FirstChild1'
import SecondChild1 from './SecondChild1'
import SecondChild2 from './SecondChild2'

const Second = () => {
  return (
    <div className='bg-white flex flex-col justify-center gap-10 p-10 rounded w-90'>
        <h1 className='text-black text-center text-xl'>This is SecondChild Component</h1>
        <div className='flex items-center justify-between gap-5'>
            <SecondChild1/>
            <SecondChild2/>
        </div>
    </div>
  )
}

export default Second