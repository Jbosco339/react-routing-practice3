import { useState } from 'react'

import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Header from './components/Header'

function App() {
  
    const[active, setActive] = useState(false);
  
  return (
    <>
      {/* <Header/> */}
      
      <div className={active ? "box active" : "box"}>
        <h1>Trial</h1>
        <p>sucess is a gradual thing</p>
    </div>
    <button onClick={()=> setActive(!active)} id='btn_new'>Click Me</button>
    <br /><br />

    <h2 className={active ? "box active" : "box"} id='another'>Another one</h2>

      <Home
      title='Welcome to Peace'
      paragraph='The love of money is begining of all evil'
      />
      <Home
      title='Let the Journey Begin'
      paragraph='The glory of the lord fills the whole earth'
      />
      <Home
      title='Frontend Here we come'
      paragraph='Love over everything'
      />
      {/* <About/>
      <Contact/> */}
    </>
  )
}

export default App
