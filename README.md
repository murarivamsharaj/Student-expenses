# 🎓 Student Expense Tracker

A comprehensive web application for tracking student expenses with category-wise budgeting and status indicators.

## 📊 Features

### **Core Features**
- ✅ User authentication (login/logout)
- ✅ Add, view, and delete expenses
- ✅ 7 expense categories with emoji icons
- ✅ Monthly budget limits per category
- ✅ Real-time budget status tracking
- ✅ Category-wise spending breakdown
- ✅ Visual progress bars
- ✅ Color-coded status indicators

### **Categories**
1. 🏠 **Hostel** - Accommodation (₹15,000)
2. 🍽️ **Food** - Meals and dining (₹10,000)
3. 📚 **Education** - Books and learning (₹8,000)
4. 🚗 **Transport** - Travel and commute (₹5,000)
5. 🛍️ **Shopping** - Clothes and items (₹5,000)
6. 🎬 **Entertainment** - Fun activities (₹3,000)
7. 📦 **Others** - Miscellaneous (₹4,000)

**Total Monthly Budget: ₹50,000**

### **Status Indicators**
- **✨ Best** (Purple) - 0-50% of budget used (Excellent control)
- **👍 Good** (Green) - 50-80% of budget used (Within limits)
- **⚠️ Bad** (Red) - 80%+ of budget used (Over budget)

## 🚀 Quick Start

### **Option 1: Test with Mock Mode (No Backend Needed)**

1. **Open the app**
   ```bash
   Open index.html in your browser
   # Or use VS Code Live Server
   ```

2. **Login with test credentials**
   ```
   Email: student@example.com
   Password: password123
   ```

3. **Test the features**
   - View 4 sample expenses
   - Add new expenses
   - Delete expenses
   - Watch category cards update
   - See budget status change

### **Option 2: Build Real Backend**

1. **Follow the Java setup**
   ```bash
   See: BACKEND_SETUP.md
   See: JAVA_SETUP_SUMMARY.md
   ```

2. **Deploy on localhost:8080**
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

3. **Connect frontend**
   ```javascript
   // Edit app.js line 5:
   USE_MOCK_MODE: false
   // Reload page
   ```

## 📁 Project Files

### **Core Application**
- **index.html** (5.6 KB) - UI structure with forms and cards
- **app.js** (14 KB) - Application logic, categories, budget calculations
- **styles.css** (5.3 KB) - Responsive styling and color schemes

### **Documentation**
- **QUICK_START.md** - Start here!
- **QUICK_REFERENCE.md** - Quick lookup guide
- **CATEGORY_BUDGET_GUIDE.md** - Detailed feature documentation
- **CATEGORY_FEATURES_SUMMARY.md** - Feature overview
- **IMPLEMENTATION_COMPLETE.md** - Full implementation details
- **CHANGELOG.md** - Change history
- **BACKEND_SETUP.md** - Complete Java backend guide
- **JAVA_SETUP_SUMMARY.md** - Quick Java reference
- **README.md** - This file

## 🎯 How to Use

### **Adding an Expense**
1. Fill the form on the left side
2. Select a category from the dropdown
3. Click "Save Expense"
4. Watch the category cards update

### **Understanding the Dashboard**
- **Top cards**: Total spent, budget, and overall status
- **Recent Expenses**: Table of all your expenses
- **Category Cards**: Visual breakdown of spending per category

### **Interpreting Status**
- Look at the color of each category card
- Check the progress bar for visual spending level
- Read the percentage to see exact budget usage

## 💰 Budget Customization

To change budget limits, edit `app.js`:

```javascript
const CATEGORIES = {
    1: { name: '🏠 Hostel', budget: 15000 },  // Change this
    2: { name: '🍽️ Food', budget: 10000 },    // And this
    // ... etc
};
```

Then reload the page.

## 🔧 Technical Stack

### **Frontend**
- HTML5
- CSS3 (Flexbox/Grid)
- Vanilla JavaScript (ES6+)
- Object-Oriented Design (Classes)

### **Features**
- Responsive design (Mobile/Tablet/Desktop)
- Mock authentication
- Local storage for tokens
- Real-time calculations
- Category-wise tracking

### **Backend Ready**
- JWT authentication support
- RESTful API integration
- CORS compatible
- Database agnostic

## 📱 Responsive Design

```
Desktop (1200px+)  → 4 category cards per row
Tablet (768px)     → 2 category cards per row
Mobile (320px+)    → 1 category card per row
```

## 🔐 Security

### **Mock Mode**
- Test credentials are hardcoded
- Safe for local testing only
- No real authentication

### **Production**
- Implement proper JWT authentication
- Use secure password hashing (BCrypt)
- Enable HTTPS
- Implement CORS properly
- Validate all inputs

## 📊 Sample Data

### **Pre-loaded Expenses**
```
Hostel Rent     ₹14,000  (93% of ₹15,000) → ⚠️ Bad
Lunch           ₹500     (5% of ₹10,000)  → ✨ Best
Textbooks       ₹2,500   (31% of ₹8,000)  → ✨ Best
Lab Equipment   ₹1,200   (31% of ₹8,000)  → ✨ Best
─────────────────────────────────────────────────
TOTAL: ₹18,200 / ₹50,000 (36%) → ✨ Best
```

## 🌐 Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### **Frontend**
```bash
# Static hosting (Netlify, Vercel, GitHub Pages)
1. Push code to GitHub
2. Connect repository to hosting platform
3. Deploy automatically
```

### **Backend**
```bash
# Java Spring Boot
1. Build JAR file
2. Deploy to server (AWS, Heroku, DigitalOcean)
3. Configure CORS and security
4. Connect frontend via API
```

## 📞 API Endpoints (When Backend is Ready)

```
POST   /api/auth/login              - User login
GET    /api/expenses                - Get all expenses
POST   /api/expenses                - Add expense
DELETE /api/expenses/{id}           - Delete expense
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Login fails | Use correct credentials (see above) |
| Categories not showing | Refresh page (F5) |
| Styles not loading | Ensure CSS file is linked |
| Mobile view broken | Check browser zoom (100%) |
| Budget not updating | Clear browser cache |

## 📈 Future Enhancements

- [ ] Monthly/yearly reports
- [ ] Expense trends and charts
- [ ] Savings goals per category
- [ ] Email notifications
- [ ] Mobile app version
- [ ] Export to PDF/Excel
- [ ] Dark mode
- [ ] Multi-user support
- [ ] Budget presets
- [ ] Recurring expenses

## 📚 Learning Resources

### **Topics Covered**
- Object-oriented JavaScript
- DOM manipulation
- Event handling
- Array methods (map, filter, reduce)
- Local storage API
- Fetch API
- Responsive CSS
- Grid and Flexbox

### **For Backend Development**
- Spring Boot framework
- RESTful API design
- Database design (JPA)
- JWT authentication
- CORS configuration
- Exception handling

## 🤝 Contributing

To contribute improvements:

1. Create a new branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is open source and available for learning purposes.

## ✨ Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-05-30 | Initial release with mock auth |
| 1.5 | 2026-05-30 | Added Java backend guide |
| 2.0 | 2026-05-30 | Category & budget tracking |

## 🎉 Getting Started

**Start here:**
1. Read: `QUICK_START.md`
2. Test: `index.html`
3. Learn: `CATEGORY_BUDGET_GUIDE.md`
4. Build: `BACKEND_SETUP.md`

## 💡 Tips

- Review your spending weekly
- Adjust budgets based on patterns
- Track all expenses, even small ones
- Use category notes for context
- Set realistic budget limits
- Celebrate when you stay under budget!

## 📞 Support

For questions or issues:
1. Check the documentation files
2. Review the code comments
3. See troubleshooting section
4. Check browser console (F12)

---

**Built with ❤️ for better expense management**

**Version 2.0 - Category & Budget Tracking Edition** 🎉

[Quick Start](QUICK_START.md) | [Budget Guide](CATEGORY_BUDGET_GUIDE.md) | [Backend Setup](BACKEND_SETUP.md) | [Quick Reference](QUICK_REFERENCE.md)
