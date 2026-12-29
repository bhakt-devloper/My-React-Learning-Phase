import React from 'react'

const Card = ({ val, index, deletefn,updatefn }) => {
    return (
        <div className='flex flex-col justify-between gap-2 p-1  bg-white'>
            <img className='h-60 w-70' src={val.image} alt="" />
            <h1 className='text-2xl'>{val.name}</h1>
            <h1 className='text-xl'>{val.age}</h1>
            <div className='flex justify-between items-center gap-5'>
                <button onClick={() => deletefn(index)} className='p-1 w-full rounded bg-red-900 text-white'>Delete</button>
                <button onClick={()=>updatefn(index)} className='p-1 w-full rounded bg-orange-500 text-white'>Update</button>
            </div>
        </div>
    )
}

export default Card