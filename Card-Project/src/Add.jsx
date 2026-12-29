import React from 'react'

const Add = ({ setData, setUser, user, setUpdateIndex, updateIndex,data }) => {
    let setForm = (e) => {
        let { name, value } = e.target
        setUser(pre => ({ ...pre, [name]: value }))
    }
    let handleSubmit = (e) => {
        e.preventDefault()
        if(updateIndex==='kunal'){
           
        setData(pre => ([...pre, user]))
        }
        else{
            //  setData(array=>{
            //    return array.map((val,index)=>{
            //         if(updateIndex===index){
            //             return user
            //         }
            //         return val
            //     })
            // })
            let copy = [...data]
            copy[updateIndex]=user
            setData(copy)
            setUpdateIndex('kunal')
      }
        setUser({
            name: '',
            age: '',
            image: ''
        })
    }
    let input = 'p-3 outline-none rounded border-gray-300 border'
    return (
        <form onSubmit={handleSubmit} action="" className='flex flex-col justify-between w-100 p-1 gap-5 bg-white ml-5'>
            <input onChange={setForm} name='name' value={user.name} className={input} type="text" placeholder='enter your name' />
            <input onChange={setForm} name='age' value={user.age} className={input} type="text" placeholder='enter your age' />
            <input onChange={setForm} name='image' value={user.image} className={input} type="text" placeholder='enter image url' />
            <button className='p-3 rounded bg-blue-600 text-white text-xl'>Submit</button>
        </form>
    )
}

export default Add