# ☕ Java Backend Setup - Quick Reference

## What Changed?
- ✅ Backend guide now **prioritizes Java Spring Boot** (removed Python)
- ✅ Comprehensive Java implementation with complete code examples
- ✅ Step-by-step instructions from project creation to deployment

## 📁 Project Structure for Java Backend

```
expense-tracker/
├── src/main/java/com/student/expense/
│   ├── ExpenseTrackerApplication.java      # Main entry point
│   ├── config/
│   │   └── SecurityConfig.java             # CORS & password encoding
│   ├── controller/
│   │   ├── AuthController.java             # Login endpoint
│   │   └── ExpenseController.java          # Expense CRUD
│   ├── dto/
│   │   ├── LoginRequest.java
│   │   ├── LoginResponse.java
│   │   ├── ExpenseRequest.java
│   │   ├── ExpenseResponse.java
│   │   └── ApiResponse.java
│   ├── model/
│   │   ├── User.java                       # User entity
│   │   └── Expense.java                    # Expense entity
│   ├── repository/
│   │   ├── UserRepository.java
│   │   └── ExpenseRepository.java
│   ├── security/
│   │   └── JwtUtil.java                    # JWT token generation/validation
│   └── service/
│       ├── AuthService.java                # Authentication logic
│       └── ExpenseService.java             # Expense business logic
├── src/main/resources/
│   └── application.properties              # Configuration
└── pom.xml                                 # Maven dependencies
```

## ⚡ Quick Start (Java)

### **Step 1: Install Prerequisites**
```bash
# Check Java installation
java -version  # Should be 17+

# Check Maven installation
mvn -version   # Should be 3.6.3+
```

### **Step 2: Create Project**
```bash
# Option A: Using Spring CLI
spring init --build=maven --java-version=17 --package-name=com.student.expense \
  --dependencies=web,jpa,h2,security expense-tracker

cd expense-tracker
```

### **Step 3: Copy Configuration**
- Copy `application.properties` config from `BACKEND_SETUP.md`
- Set up package structure: `src/main/java/com/student/expense/`

### **Step 4: Copy Code Files**
Copy all Java files from `BACKEND_SETUP.md`:
1. `SecurityConfig.java` → `src/main/java/com/student/expense/config/`
2. Entity classes → `src/main/java/com/student/expense/model/`
3. DTO classes → `src/main/java/com/student/expense/dto/`
4. Controllers → `src/main/java/com/student/expense/controller/`
5. Services → `src/main/java/com/student/expense/service/`
6. Repositories → `src/main/java/com/student/expense/repository/`
7. `JwtUtil.java` → `src/main/java/com/student/expense/security/`
8. `ExpenseTrackerApplication.java` → `src/main/java/com/student/expense/`

### **Step 5: Add pom.xml Dependencies**
Replace your `pom.xml` with the complete version from `BACKEND_SETUP.md`

### **Step 6: Build & Run**
```bash
# Clean and build
mvn clean install

# Run the application
mvn spring-boot:run
```

## ✅ Verify It Works

### **Check 1: Server Running**
```bash
curl http://localhost:8080/h2-console
# Should return login page
```

### **Check 2: Login Test**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student@example.com","password":"password123"}'

# Should return:
# {"success":true,"data":{"token":"eyJ...","name":"Student User"}}
```

### **Check 3: Get Expenses**
```bash
# Replace TOKEN with actual JWT from login
curl -X GET http://localhost:8080/api/expenses \
  -H "Authorization: Bearer TOKEN"

# Should return:
# {"success":true,"data":{"content":[],"totalElements":0,"totalPages":0}}
```

## 🔗 Connect Frontend

Once backend is running:

1. **Frontend is already in mock mode** - Open `index.html`
2. **Edit `app.js` line 5:**
   ```javascript
   USE_MOCK_MODE: false,  // Change from true to false
   ```
3. **Reload the browser** - Frontend now uses Java backend!

## 🐛 Troubleshooting

| Error | Solution |
|-------|----------|
| `java: command not found` | Install Java 17+ from java.com |
| `mvn: command not found` | Install Maven from maven.apache.org |
| `Port 8080 in use` | Change in `application.properties`: `server.port=8081` |
| `H2 console not accessible` | Verify `spring.h2.console.enabled=true` in config |
| `CORS error on frontend` | Check `SecurityConfig.java` has correct CORS mappings |
| `JWT token invalid` | Ensure `jwt.secret` value is same in backend config |

## 📚 Key Features Implemented

- ✅ **Spring Boot 3.2** - Latest stable version
- ✅ **Spring Data JPA** - Database ORM
- ✅ **H2 Database** - In-memory DB (no setup needed)
- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Spring Security** - Password hashing with BCrypt
- ✅ **CORS Configuration** - Works with frontend
- ✅ **RESTful API** - Clean endpoint design
- ✅ **Lombok** - Reduces boilerplate code
- ✅ **Exception Handling** - Proper error responses

## 📖 Documentation References

- Complete code: `BACKEND_SETUP.md` (Java section)
- Frontend integration: See `QUICK_START.md`
- API specifications: See `BACKEND_SETUP.md` (API Endpoints section)

---

**Ready to build? Start with Step 1 above! 🚀**
