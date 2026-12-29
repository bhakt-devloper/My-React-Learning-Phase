import React, { useContext } from 'react'
import Parent from './Components/Parent'
import { ContextProvider, MyContext } from './Context/Context'

const App = () => {
  let {toggle,text} = useContext(MyContext)
  
  return (
    <div className='min-h-screen bg-white flex flex-col justify-center gap-10 items-center rounded'>
      {toggle&&<h1 className='text-4xl text-red-600'>Hello I am {text}</h1>}
      <h1 className='text-2xl'>This is App Component</h1>
        <Parent/>
    </div>
  )
}

export default App