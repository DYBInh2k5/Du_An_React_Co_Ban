import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Đây là điểm khởi đầu của ứng dụng React
// ReactDOM.createRoot tạo root để render React component
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
