import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './components/Header'
import MainContainer from './components/MainContainer'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='p-[20px]'>
      <Header/>
      <MainContainer/>

    </div>
      
    </>
  )
}

export default App
