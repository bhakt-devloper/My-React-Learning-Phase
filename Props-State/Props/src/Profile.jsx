import React from 'react'
import "./Profile.css"
const Profile = ({name , age,about,image}) => {
  return (
    <div className='box'>
      <img src={image} alt="" />
      <div className='text'>
        <h1>{name}</h1>
        <h3>Age : {age}</h3>
        <p>{about}</p>
      </div>
    </div>
  )
}

export default Profile
