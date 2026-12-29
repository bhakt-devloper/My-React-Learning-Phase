import React ,{useRef} from 'react'

const Form = () => {
    const data = useRef({})
    
    let handleSubmit = (e)=>{
        e.preventDefault();
        let obj={
            name:data.current.name.value,
            email:data.current.email.value,
            password:data.current.password.value,
        }
        console.log(obj);
        data.current.name.value=''
        data.current.email.value=''
        data.current.password.value=''
    }
    
    let input = 'p-2 outline-none rounded border-2 border-gray-300'
  return (
    <form onSubmit={handleSubmit} className='flex flex-col gap-5 justify-between p-2 rounded w-100 bg-white'>
        <h1 className='text-2xl text-gray-600'>Detail</h1>
        <input ref={(e)=>data.current.name=e} className={input} type="text" placeholder='enter your name'/>
        <input ref={(e)=>data.current.email=e} className={input} type="text" placeholder='enter your email'/>
        <input ref={(e)=>data.current.password=e} className={input} type="text" placeholder='enter your password'/>
        <button className='p-2 rounded bg-blue-900 text-white text-xl'>Submit</button>
    </form>
  )
}

export default Form
