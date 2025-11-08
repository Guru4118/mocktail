import React from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/all'
import Box_learn from './Box_learn'
import Navbar from './component/Navbar'
import Hero from './pages/Hero'
gsap.registerPlugin(ScrollTrigger, SplitText)
function App() {
  return (
    <div>
      {/* <Box_learn/> */}
      {/* <Navbar/> */}
      <Hero/>
      
    </div>
  )
}

export default App
