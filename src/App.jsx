import { useState } from 'react'
import './App.css'
import Counter from './components/Counter'
import TodoList from './components/TodoList'
import UserCard from './components/UserCard'
import Timer from './components/Timer'

// Component chính của ứng dụng
function App() {
  const [activeTab, setActiveTab] = useState('counter')

  // Dữ liệu mẫu cho UserCard (minh họa Props)
  const users = [
    {
      name: 'Nguyễn Văn A',
      role: 'Frontend Developer',
      avatar: '👨‍💻',
      skills: ['React', 'JavaScript', 'CSS']
    },
    {
      name: 'Trần Thị B',
      role: 'UI/UX Designer',
      avatar: '👩‍🎨',
      skills: ['Figma', 'Photoshop', 'Design']
    },
    {
      name: 'Lê Văn C',
      role: 'Backend Developer',
      avatar: '👨‍💼',
      skills: ['Node.js', 'MongoDB', 'API']
    }
  ]

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 Học React Từ Cơ Bản Đến Nâng Cao</h1>
        <p>Khám phá các tính năng của React qua các ví dụ thực tế</p>

        {/* Navigation Tabs */}
        <div className="tabs">
          <button 
            className={activeTab === 'counter' ? 'active' : ''}
            onClick={() => setActiveTab('counter')}
          >
            Bộ Đếm
          </button>
          <button 
            className={activeTab === 'timer' ? 'active' : ''}
            onClick={() => setActiveTab('timer')}
          >
            Đồng Hồ
          </button>
          <button 
            className={activeTab === 'todo' ? 'active' : ''}
            onClick={() => setActiveTab('todo')}
          >
            Todo List
          </button>
          <button 
            className={activeTab === 'users' ? 'active' : ''}
            onClick={() => setActiveTab('users')}
          >
            User Cards
          </button>
        </div>

        {/* Hiển thị component theo tab được chọn */}
        <div className="content">
          {activeTab === 'counter' && (
            <div>
              <Counter />
              <div className="explanation">
                <h3>💡 Học được gì?</h3>
                <p>useState Hook, Event Handling, Component cơ bản</p>
              </div>
            </div>
          )}

          {activeTab === 'timer' && (
            <div>
              <Timer />
              <div className="explanation">
                <h3>💡 Học được gì?</h3>
                <p>useEffect Hook, Side Effects, Cleanup Functions</p>
              </div>
            </div>
          )}

          {activeTab === 'todo' && (
            <div>
              <TodoList />
              <div className="explanation">
                <h3>💡 Học được gì?</h3>
                <p>State phức tạp, Array methods, List rendering, Key prop</p>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div>
              <div className="user-grid">
                {users.map((user, index) => (
                  <UserCard
                    key={index}
                    name={user.name}
                    role={user.role}
                    avatar={user.avatar}
                    skills={user.skills}
                  />
                ))}
              </div>
              <div className="explanation">
                <h3>💡 Học được gì?</h3>
                <p>Props, Component reusability, Data passing</p>
              </div>
            </div>
          )}
        </div>

        <div className="learning-section">
          <h2>📚 Kiến Thức Đã Học:</h2>
          <ul>
            <li>✅ React Components & JSX</li>
            <li>✅ useState Hook - Quản lý State</li>
            <li>✅ useEffect Hook - Side Effects</li>
            <li>✅ Props - Truyền dữ liệu</li>
            <li>✅ Event Handling - Xử lý sự kiện</li>
            <li>✅ Conditional Rendering - Render có điều kiện</li>
            <li>✅ List & Keys - Render danh sách</li>
          </ul>
        </div>
      </header>
    </div>
  )
}

export default App
