import React from 'react'
import Profile from './Profile'
import "./Profile.css"
const App = () => {
  return (
    <div className='full'>
    <div className='profile' style={{backgroundImage:"url(https://static.vecteezy.com/system/resources/previews/033/658/776/large_2x/blurred-background-blue-mix-purple-abstract-multi-color-gradient-flowing-wall-background-free-photo.jpg)",backgroundPosition:"center",backgroundSize:"cover"}}>
      <Profile name="Joyal" age={32} about="hey i am amit react devloper in amazon i am exprience in 10 years" image="https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&fl=progressive&q=70&fm=jpg"/>
      
    </div>
     <div className='profile' style={{backgroundImage:"url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGAHbanCYlrED8A8gjnaF1-Bsz0bYuHDnc68k50KUCjpVcnA_d-85Sigs&s=10)",backgroundPosition:"center",backgroundSize:"cover"}}>
      <Profile name="Teesa" age={35} about="hey i am Teesa react devloper in Flipcart i am exprience in 12 years" image="https://img.magnific.com/free-photo/african-teenage-girl-portrait-happy-smiling-face_53876-146757.jpg?semt=ais_hybrid&w=740&q=80"/>
      
    </div>
    <div className='profile' style={{backgroundImage:"url(https://www.imageshine.in/uploads/gallery/best-purple-wallpaper.jpg)",backgroundPosition:"center",backgroundSize:"cover"}}>
      <Profile name="Pensia" age={29} about="hey i am Pensia react devloper in amazon i am exprience in 8 years" image="https://writestylesonline.com/wp-content/uploads/2020/01/Three-Things-To-Consider-When-Deciding-On-Your-LinkedIn-Profile-Picture.jpg"/>
      
    </div>
    
    </div>
  )
}

export default App
