# 📝 React Task Manager Dashboard

A fully functional Task Manager built using React with authentication, task management, validation, search, filter, and persistent storage.

---

## 🚀 Features

### 🔐 Authentication
- Fake login system using localStorage
- Protected routes
- Logout functionality

### 📝 Task Management
- Add tasks with title and priority
- Mark tasks as Completed / Pending
- Delete tasks
- Prevent duplicate tasks

### 🔍 Search & Filter
- Search tasks by title
- Filter by All / Completed / Pending

### 📊 Dashboard
- Total tasks
- Completed tasks
- Pending tasks
- Auto-updating stats

### ✅ Validation (Zod)
- Minimum 3 characters
- Maximum 100 characters
- Required fields
- Enum priority validation

### 💾 Persistence
- All tasks stored in localStorage
- Data persists after refresh

### 📱 Responsive Design
- Works on mobile, tablet, and desktop

---

## 🛠️ Tech Stack
- React (Vite)
- React Router DOM
- Zod
- CSS (No Tailwind)
- LocalStorage

---

## 📂 Installation

```bash
npm install
npm run dev