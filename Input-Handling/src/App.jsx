import React, { useState } from 'react'

const App = () => {
  let input = 'rounded border-none p-2 outline-none bg-white w-80 h-13 text-2xl '
  let h1 = 'text-5xl text-blue-950 text-center w-100'
  const [user, setUser] = useState({
    name:'',
    age:'',
    url:'',
  });
  console.log(user);
  let changeUser = (e)=>{
    setUser({...user, [e.target.name]:e.target.value})
  }

  return (
    <div className='flex items-center justify-center h-screen gap-10'>
      <h1 className={h1}>Hello {user.name.slice(0 , 20)||'User'}...</h1>
      <div className='flex flex-col items-center justify-center rounded gap-5 bg-gray-200 p-5 w-100 h-150'>
        <img className='w-80 h-80 rounded-[100%]' src={user.url||'https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001882.png'} alt="" />
        <div className='flex flex-col gap-2'>
          <input name='url' className={input} onChange={changeUser} type="text" placeholder='enter image url' />
          <input name='name' className={input} onChange={changeUser} type="text" placeholder='enter your name' />
          <input name='age' className={input} onChange={changeUser} type="number" placeholder='enter your age' />
        </div>
      </div>
      <h1 className={h1}>Your Age is {user.age.slice(0,3)||'X'}...</h1>
    </div>
  )
}

export default App
