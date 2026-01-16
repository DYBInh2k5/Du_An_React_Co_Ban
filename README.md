# Dự Án React Cơ Bản 🚀

Đây là dự án React đơn giản để học từ đầu, giúp bạn hiểu rõ cấu trúc và cách hoạt động của React.

## 📁 Cấu Trúc Dự Án

```
learn-react-basic/
├── index.html          # File HTML chính
├── package.json        # Quản lý dependencies và scripts
├── vite.config.js      # Cấu hình Vite (build tool)
├── src/
│   ├── main.jsx       # Điểm khởi đầu của React app
│   ├── App.jsx        # Component chính với navigation
│   ├── App.css        # Style cho App component
│   ├── index.css      # Style toàn cục
│   └── components/    # Thư mục chứa các components
│       ├── Counter.jsx       # Component bộ đếm
│       ├── Counter.css
│       ├── Timer.jsx         # Component đồng hồ bấm giờ
│       ├── Timer.css
│       ├── TodoList.jsx      # Component danh sách công việc
│       ├── TodoList.css
│       ├── UserCard.jsx      # Component thẻ người dùng
│       └── UserCard.css
└── README.md          # File này
```

## 🚀 Cách Chạy Dự Án

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Chạy development server
```bash
npm run dev
```

Mở trình duyệt và truy cập: http://localhost:5173

### 3. Build cho production
```bash
npm run build
```

## 📚 Giải Thích Các File

### `index.html`
- File HTML gốc, chứa thẻ `<div id="root">` nơi React sẽ render
- Import file `main.jsx` để khởi động React

### `src/main.jsx`
- Điểm khởi đầu của ứng dụng React
- Sử dụng `ReactDOM.createRoot()` để render component `<App />` vào DOM

### `src/App.jsx`
- Component chính với navigation tabs
- Quản lý state để chuyển đổi giữa các components
- Import và sử dụng các components con

### `src/components/`
Thư mục chứa các components để học:

1. **Counter.jsx** - Bộ đếm đơn giản
   - useState để quản lý số đếm
   - Event handlers (increment, decrement, reset)

2. **Timer.jsx** - Đồng hồ bấm giờ
   - useEffect để tạo interval
   - Cleanup function để clear interval
   - Format thời gian

3. **TodoList.jsx** - Danh sách công việc
   - State phức tạp với array of objects
   - CRUD operations (Create, Read, Update, Delete)
   - List rendering với map()
   - Controlled inputs

4. **UserCard.jsx** - Thẻ người dùng
   - Nhận dữ liệu qua Props
   - Component reusability
   - Render dynamic content

### `vite.config.js`
- Cấu hình Vite - công cụ build nhanh và hiện đại
- Plugin React để hỗ trợ JSX và Fast Refresh

## 🎯 Những Gì Bạn Sẽ Học

### 1. Counter Component (Bộ Đếm)
- useState Hook để quản lý state
- Event handlers (onClick)
- Cách tạo và sử dụng functions trong component

### 2. Timer Component (Đồng Hồ)
- useEffect Hook cho side effects
- setInterval và clearInterval
- Cleanup functions
- Format dữ liệu hiển thị

### 3. TodoList Component (Danh Sách Công Việc)
- State phức tạp với array of objects
- CRUD operations (Create, Read, Update, Delete)
- Array methods: map, filter
- Controlled inputs
- Key prop trong list rendering

### 4. UserCard Component (Thẻ Người Dùng)
- Props - truyền dữ liệu từ parent sang child
- Component reusability
- Destructuring props
- Render dynamic content

## 💡 Bước Tiếp Theo

1. Thử thay đổi nội dung trong `App.jsx`
2. Tạo component mới trong folder `src/`
3. Học về Props bằng cách truyền dữ liệu giữa components
4. Tìm hiểu thêm về React Hooks: `useEffect`, `useContext`...

## 📖 Tài Liệu Tham Khảo

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)

Chúc bạn học tốt! 🎉
