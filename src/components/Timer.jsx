import { useState, useEffect } from 'react'
import './Timer.css'

// Component Timer - Minh họa useEffect Hook
function Timer() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    let interval = null

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds + 1)
      }, 1000)
    } else if (!isRunning && seconds !== 0) {
      clearInterval(interval)
    }

    // Cleanup function - chạy khi component unmount
    return () => clearInterval(interval)
  }, [isRunning, seconds])

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60)
    const secs = totalSeconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleStartStop = () => {
    setIsRunning(!isRunning)
  }

  const handleReset = () => {
    setSeconds(0)
    setIsRunning(false)
  }

  return (
    <div className="timer">
      <h2>⏱️ Đồng Hồ Bấm Giờ</h2>
      <div className="timer-display">{formatTime(seconds)}</div>
      <div className="timer-buttons">
        <button onClick={handleStartStop}>
          {isRunning ? '⏸️ Dừng' : '▶️ Bắt đầu'}
        </button>
        <button onClick={handleReset}>🔄 Reset</button>
      </div>
      <p className="timer-info">
        {isRunning ? '⏳ Đang chạy...' : '⏸️ Đã dừng'}
      </p>
    </div>
  )
}

export default Timer
