import React from 'react'
import Nav from './shared/components/Nav'
import HeroSection from "./features/Herosection/HeroSection"
import DealsPage from './features/deals/pages/DealsPage'
import 'remixicon/fonts/remixicon.css';

const App = () => {
  return (
    <div className='h-[100vh]'>
      <Nav/>
      <HeroSection/>
      <div className='h-[50%] p-0'>
<DealsPage/>

      </div>
    </div>
  )
}

export default App
