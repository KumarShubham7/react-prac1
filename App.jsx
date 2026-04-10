import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Nested from './components/Nested'
import Grouping from './components/Grouping'
import Character from './components/Character'
import MultipleCounters from './components/MultipleCounters'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
         <MultipleCounters/>
    </>
  )
}

export default App
