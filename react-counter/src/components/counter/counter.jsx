import React from 'react'
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  console.log(count)
    return (
      <>
        <div id='counters'>
          <button onClick={() => setCount((count) => count + 1)}>
            +
          </button>
          <h1>
            Count is {count}
          </h1>
          <button onClick={() => setCount((count) => count - 1)} disabled={count === 0}>
            -
          </button>
        </div>
      </>
    )
}

export default Counter