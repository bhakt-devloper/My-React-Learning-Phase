import React, { useEffect, useState } from 'react'
import Nav from './Nav'
import Add from './Add'
import Card from './Card'

const App = () => {
  const [user, setUser] = useState({
    name: '',
    age: '',
    image: ''
  })
  const [data, setData] = useState([])
  const [updateIndex, setUpdateIndex] = useState('kunal')
  console.log(updateIndex);
  
  let deletefn = (index) => {
    setData(data.filter((val, ind) => ind !== index))
    
  }
  let updatefn = (index)=>{
    console.log(index);
    
    setUser(
      data[index]
    )
    setUpdateIndex(index)
  }

  return (
    <div className='min-h-screen flex flex-col gap-5  bg-sky-100 flex-wrap pb-5'>
      <Nav />
      <Add setUser={setUser} setData={setData} user={user} setUpdateIndex={setUpdateIndex} updateIndex={updateIndex} data={data} />
      <div className='flex gap-5 ml-5'>
        {
          data.map((val, index) => <Card val={val} index={index} deletefn={deletefn} updatefn={updatefn}/>)
        }
      </div>
    </div>
  )
}

export default App