import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
let RHF = ({setToggle,setData,form,update,setUpdate}) => {
    let {handleSubmit , reset , register,formState:{errors}
     } = useForm();
    useEffect(()=>{
      if(update!==null){
      reset(form)
    }
    else{
      reset({
        name:'',
        age:'',
        image:''
      })
    }
    },[update,form,reset])
    let formSubmit = (data) =>{
      if(update!==null){
        setData(pre=>{
          return pre.map((val,index)=>{
            if(update===index) return data
            return val
          })
        })
        setUpdate(null)
      }
      else{
        setData(pre=>[...pre,data])
      }
        setToggle(pre=>!pre)
        reset();   
    }
    let input = 'p-2 outline-none rounded border-2 border-gray-300'
  return (
    <form onSubmit={handleSubmit(formSubmit)} className='flex flex-col gap-5 justify-between p-2 rounded w-100 bg-white'>
        <div className='flex justify-between items-center'>
          <h1 className='text-2xl text-gray-600'>Detail</h1>
          <h1 onClick={()=>setToggle(pre=>!pre)}>✖</h1>
        </div>
        <div className='flex flex-col'>
          <input {...register('name',{
          required:'Name is required',
          minLength:{
            value:4,
            message:'do not enter enter below of 4'
          },
          maxLength:{
            value:20,
            message:'do not enter above of 20 digit'
          }
        })} className={input} type="text" placeholder='enter your name'/>
        {errors.name&&<p className="text-red-600">{errors.name.message}</p>}
        </div>
        <div className='flex flex-col'>
          <input {...register('age',{
          required:'Age is required',
          maxLength:{
            value:2,
            message:'do not enter above of 2 digit'
          }
        })} className={input} type="number" placeholder='enter your age'/>
        {errors.age&&<p className="text-red-600">{errors.age.message}</p>}
        </div>
        <div className='flex flex-col'>
          <input {...register('image',{
          required:'url is required'
        })} className={input} type="text" placeholder='enter image url'/>
        {errors.image&&<p className="text-red-600">{errors.image.message}</p>}
        </div>
        <button className='p-2 rounded bg-blue-900 text-white text-xl'>Submit</button>
    </form>
  )
}

export default RHF
