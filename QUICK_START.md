# 🚀 Quick Start Guide - Student Expense Tracker

## ✅ Mock Mode (Ready NOW!)

Your app is already set up to work **without a backend**!

### **Test It Now:**

1. **Open `index.html` in your browser**
   - Or use Live Server in VS Code (`right-click → Open with Live Server`)

2. **Login with test credentials:**
   - Email: `student@example.com`
   - Password: `password123`

3. **What you can do in Mock Mode:**
   - ✅ Login/Logout
   - ✅ View sample expenses
   - ✅ Add new expenses
   - ✅ Delete expenses
   - ✅ See total calculations

---

## 🔄 Switch to Real Backend (Later)

When you have a backend running on `localhost:8080`:

1. **Edit `app.js` (line 5):**
   ```javascript
   USE_MOCK_MODE: false,  // Change to false
   ```

2. **Reload the app** - Now it uses your real API!

---

## 📚 Backend Setup

See **`BACKEND_SETUP.md`** for:
- Complete API endpoint specifications
- Java/Spring Boot, Node.js, or Python setup guides
- How to implement authentication & database
- Testing tips

---

## 🎯 Features Implemented

- ✅ **Mock Authentication** - Works without backend
- ✅ **JWT Token Support** - Ready for real backend
- ✅ **Expense Management** - Add, view, delete expenses
- ✅ **Dashboard** - Shows totals and budget status
- ✅ **Responsive UI** - Works on desktop and mobile

---

## 📁 Files Overview

```
Student_Expenses/
├── index.html          # Login & Dashboard UI
├── app.js              # JavaScript logic (with mock mode)
├── styles.css          # Styling
├── QUICK_START.md      # This file
└── BACKEND_SETUP.md    # How to build a real backend
```

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Login fails | Check credentials: `student@example.com` / `password123` |
| UI not showing | Open browser console (F12) to see errors |
| Expenses not saving | Mock mode stores in memory only (reload loses data) |
| Want to persist data? | Build a backend using `BACKEND_SETUP.md` |

---

**Happy coding! 🎉**
