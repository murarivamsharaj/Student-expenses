# 📋 Quick Reference Card

## 🎯 Categories & Budgets
```
ID │ Category        │ Budget  │ ID │ Category        │ Budget
───┼─────────────────┼─────────┼────┼─────────────────┼────────
1  │ 🏠 Hostel       │ ₹15,000 │ 5  │ 🛍️ Shopping     │ ₹5,000
2  │ 🍽️ Food         │ ₹10,000 │ 6  │ 🎬 Entertainment│ ₹3,000
3  │ 📚 Education    │ ₹8,000  │ 7  │ 📦 Others       │ ₹4,000
4  │ 🚗 Transport    │ ₹5,000  │    │ TOTAL           │ ₹50,000
```

## 📊 Status Indicators
```
✨ Best  = 0-50% used    (Excellent! Keep it up)
👍 Good  = 50-80% used   (Within limits, good job)
⚠️ Bad   = 80%+ used     (Over budget, cut spending)
```

## 🔑 Login Credentials (Mock Mode)
```
Email: student@example.com
Password: password123
```

## 🎮 Quick Actions
```
Add Expense    → Fill form → Select category → Click Save
View Expenses  → Check "Recent Expenses" table
Delete Expense → Click Delete button in table row
View Status    → Check category cards below
```

## 📱 File Locations
```
Frontend Files:
├── index.html     ← UI structure
├── app.js         ← Logic & categories
└── styles.css     ← Styling

Documentation:
├── QUICK_START.md              ← Start here
├── CATEGORY_BUDGET_GUIDE.md   ← Detailed guide
├── IMPLEMENTATION_COMPLETE.md  ← Full summary
└── BACKEND_SETUP.md            ← Java backend
```

## 🔧 Configuration
```javascript
// To customize budgets, edit app.js:
const CATEGORIES = {
    1: { name: '🏠 Hostel', budget: 15000 },  ← Change budget
    // ... rest of categories
};
```

## 🔄 Switch to Real Backend
```javascript
// In app.js, change line 5:
USE_MOCK_MODE: true   →   USE_MOCK_MODE: false
// Then reload page!
```

## 📊 Sample Expense Entry
```
Title:      Hostel Rent
Amount:     15000
Date:       2026-05-25
Category:   🏠 Hostel
Notes:      Monthly payment
Status:     Saved! ✓
```

## 💡 Example Scenarios

### Scenario 1: All Expenses Below Budget
```
Hostel:        ₹10,000 (67% of ₹15,000) = 👍 Good
Food:          ₹5,000  (50% of ₹10,000) = 👍 Good
Education:     ₹2,000  (25% of ₹8,000)  = ✨ Best
Transport:     ₹1,000  (20% of ₹5,000)  = ✨ Best
─────────────────────────────────────────────────
TOTAL:         ₹18,000 (36% of ₹50,000) = ✨ Best
```

### Scenario 2: Some Categories Over Budget
```
Hostel:        ₹16,000 (107% of ₹15,000) = ⚠️ Bad
Food:          ₹10,500 (105% of ₹10,000) = ⚠️ Bad
Education:     ₹4,000  (50% of ₹8,000)   = 👍 Good
─────────────────────────────────────────────────
TOTAL:         ₹30,500 (61% of ₹50,000)  = 👍 Good
```

## 🎨 Color Guide
```
Background Color → Status
═════════════════════════
Purple          → ✨ Best (efficient)
Green           → 👍 Good (acceptable)
Red             → ⚠️ Bad (over budget)
Gray (default)  → Future expense item
```

## ✅ Checklist

Before showing to others:
- [ ] Test login/logout
- [ ] Add 2-3 expenses
- [ ] Check category cards update
- [ ] Verify progress bars change
- [ ] Check status colors
- [ ] Test on mobile (responsive)
- [ ] Try deleting an expense
- [ ] Verify totals recalculate

## 🚀 Deployment Steps

1. **Local Testing**
   ```bash
   Open index.html in browser
   Test mock mode (no backend needed)
   ```

2. **Backend Setup** (When ready)
   ```bash
   Build Java Spring Boot backend
   Deploy on localhost:8080
   Change USE_MOCK_MODE to false
   Connect frontend to backend
   ```

3. **Production**
   ```bash
   Deploy frontend (HTML/CSS/JS)
   Deploy backend (Java app)
   Connect with HTTPS
   Enable CORS properly
   ```

## 📞 Troubleshooting

| Problem | Solution |
|---------|----------|
| Categories not showing | Reload page (F5) |
| Budget status not updating | Check if expense was saved |
| Cards not colorful | Verify CSS file is loaded |
| Mobile view broken | Check responsive classes in CSS |
| Can't select category | Ensure proper form value |

## 📈 Performance Tips

- Keep monthly expenses under ₹50,000
- Review category status weekly
- Adjust budgets monthly
- Track spending trends
- Set goals per category
- Celebrate when you stay under budget!

## 🎯 Budget Allocation Strategy

```
Essential:  🏠 + 🚗 + 🍽️ = ₹30,000 (60%)
Growth:     📚            = ₹8,000  (16%)
Fun:        🎬 + 🛍️       = ₹8,000  (16%)
Buffer:     📦            = ₹4,000  (8%)
```

## ⌨️ Keyboard Shortcuts (Future)
```
Tab      → Move between form fields
Enter    → Submit form
Escape   → Close modal (when implemented)
```

## 🔐 Security Notes
```
✓ Mock mode: Credentials hardcoded (safe for testing)
✓ Real backend: Use proper authentication (JWT)
✓ Never expose secrets in frontend code
✓ Always use HTTPS in production
✓ Validate input on both frontend & backend
```

---

**Need more help? See IMPLEMENTATION_COMPLETE.md** 📖

**Ready to build the backend? See BACKEND_SETUP.md** ☕
