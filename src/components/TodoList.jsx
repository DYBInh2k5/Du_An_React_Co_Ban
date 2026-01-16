import { useState } from 'react'
import './TodoList.css'

// Component TodoList - Minh họa State phức tạp và List rendering
function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Học React Components', completed: true },
    { id: 2, text: 'Học React Hooks', completed: false },
    { id: 3, text: 'Làm dự án thực tế', completed: false }
  ])
  const [inputValue, setInputValue] = useState('')

  // Thêm todo mới
  const addTodo = () => {
    if (inputValue.trim() === '') return
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    }
    setTodos([...todos, newTodo])
    setInputValue('')
  }

  // Đánh dấu hoàn thành
  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  // Xóa todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div className="todo-list">
      <h2>📝 Danh Sách Công Việc</h2>
      
      <div className="todo-input">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Thêm công việc mới..."
        />
        <button onClick={addTodo}>Thêm</button>
      </div>

      <ul className="todos">
        {todos.map(todo => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span>{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)} className="delete-btn">
              🗑️
            </button>
          </li>
        ))}
      </ul>

      <div className="todo-stats">
        Hoàn thành: {todos.filter(t => t.completed).length} / {todos.length}
      </div>
    </div>
  )
}

export default TodoList
