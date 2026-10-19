import { useState } from 'react'
import Navbar from './components/Navbar'
import './App.css'
import './index.css'
import Manager from './components/manager'
import Footer from './components/footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Manager/>
      <Footer/>
     
    </>
  )
}

export default App
