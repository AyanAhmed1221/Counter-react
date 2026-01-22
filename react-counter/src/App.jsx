import React from 'react'
import Counter from './components/counter/counter.jsx'
import './App.css'

function App() {
  return (
    <div> 
    <h1>Counter App</h1>
    <div id='cards'> 
      <div className="count1">
        <Counter />
      </div>
      <div className="count2">
        <Counter />
      </div>
      <div className="count3">
        <Counter />
      </div>
      <div className="count4">
        <Counter />
      </div>
      <div className="count5">
        <Counter />
      </div>
      </div>
      </div>
  )
}

export default App
