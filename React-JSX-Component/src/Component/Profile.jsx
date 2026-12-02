import "./Profile.css"
let Profile=()=>{
    return (
        <div className="box">
            <h1 className="head">My Profile</h1>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLl6NdZe3LMNsP1WlrZIHYyCmcxD9-lJFUjVeWDP_rvQ&s" alt="" />
            <div className="text">
            <h2>Bhaktvatsal Patidar</h2>
            <h4>Frontend Developer</h4>
            <p>I am CSE student and learning React.</p>
            </div>
            <button>Contect Me</button>
        </div>
    )
}
export default Profile;