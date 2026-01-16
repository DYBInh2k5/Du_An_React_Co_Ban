import { useState } from 'react'
import './Counter.css'

// Component Counter - Minh họa State và Event Handling
function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)
  const reset = () => setCount(0)

  return (
    <div className="counter">
      <h2>Bộ Đếm</h2>
      <div className="counter-display">{count}</div>
      <div className="counter-buttons">
        <button onClick={decrement}>➖ Giảm</button>
        <button onClick={reset}>🔄 Reset</button>
        <button onClick={increment}>➕ Tăng</button>
      </div>
    </div>
  )
}

export default Counter
