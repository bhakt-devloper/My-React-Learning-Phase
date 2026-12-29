import React, { useState } from 'react'
import RHF from './RHF'
import Card from './Card'
const App = () => {
  const [toggle, setToggle] = useState(true)
  const [form, setForm] = useState({
    name:'',
    age:'',
    image:''
  })
  const [data, setData] = useState([])
  const [update, setUpdate] = useState(null)
  let deletefn = (ind)=>{
    setData(data.filter((val,index)=>index!==ind))
  }
  let updatefn =(ind)=>{
    setToggle(pre=>!pre)
    setForm(data[ind])
    setUpdate(ind)
  }
  return (
    <>
    {toggle?
    <div className='flex items-center justify-center h-screen bg-[#000000cb]' >
      <RHF setToggle={setToggle} setData={setData} form={form} update={update} setUpdate={setUpdate}/>
    </div >:<><div className='flex justify-between items-center p-3 bg-white '><h1 className='text-2xl text-blue-700'>Card</h1><h1 onClick={()=>{setToggle(pre=>!pre) ;setForm({
    name:'',
    age:'',
    image:''
  })}} className='bg-blue-700 text-white px-4 py-2 rounded cursor-pointer'>Add</h1></div><div className='flex flex-wrap gap-5 p-5 bg-[#000000cb] min-h-screen'>{data.map((val,index)=><Card val={val} index={index} deletefn={deletefn} updatefn={updatefn}/>)}</div></>
    }
    </>
  )
}

export default App
