import { useState } from 'react'

import './App.css'
import MeasureHeight from './component/MeasureHeight'
import RefForm from './component/RefForm'
import StopWatch from './component/StopWatch'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <MeasureHeight/>
        <RefForm/>
        <StopWatch/>
    </>
  )
}

export default App
