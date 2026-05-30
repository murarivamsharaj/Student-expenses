// ==========================================
// 0. Configuration & Mock Mode
// ==========================================
const CONFIG = {
    USE_MOCK_MODE: true,
    API_BASE_URL: 'http://localhost:8080/api'
};

// Category definitions with monthly budgets
const CATEGORIES = {
    1: { name: '🏠 Hostel', budget: 15000 },
    2: { name: '🍽️ Food', budget: 10000 },
    3: { name: '📚 Education', budget: 8000 },
    4: { name: '🚗 Transport', budget: 5000 },
    5: { name: '🛍️ Shopping', budget: 5000 },
    6: { name: '🎬 Entertainment', budget: 3000 },
    7: { name: '📦 Others', budget: 4000 }
};

// Initial default calculation (will be overridden by the slider)
const INITIAL_TOTAL_BUDGET = Object.values(CATEGORIES).reduce((sum, cat) => sum + cat.budget, 0);

// Mock data for testing
const MOCK_DATA = {
    validUser: { email: 'student@example.com', password: 'password123' },
    expenses: [
        { id: 1, title: 'Textbooks', amount: 2500, expenseDate: '2026-05-28', categoryId: 3, notes: 'Organic Chemistry' },
        { id: 2, title: 'Hostel Rent', amount: 14000, expenseDate: '2026-05-25', categoryId: 1, notes: 'May payment' },
        { id: 3, title: 'Lab Equipment', amount: 1200, expenseDate: '2026-05-20', categoryId: 3, notes: 'Experiment supplies' },
        { id: 4, title: 'Lunch', amount: 500, expenseDate: '2026-05-29', categoryId: 2, notes: 'Daily meal' }
    ]
};

// ==========================================
// 1. Base Class: API Infrastructure (Inheritance Base)
// ==========================================
class ApiClient {
    constructor(baseURL, useMock = false) {
        this.baseURL = baseURL;
        this.useMock = useMock;
    }

    getHeaders(requiresAuth = true) {
        const headers = { 'Content-Type': 'application/json' };
        if (requiresAuth) {
            const token = localStorage.getItem('jwt_token');
            if (token) headers['Authorization'] = `Bearer ${token}`;
        }
        return headers;
    }

    async request(endpoint, options = {}) {
        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, options);
            const data = await response.json();
            
            if (!response.ok || !data.success) {
                throw new Error(data.message || 'API request failed');
            }
            return data;
        } catch (error) {
            console.error(`API Error [${endpoint}]:`, error.message);
            throw error;
        }
    }
}

// ==========================================
// 2. Derived Classes: Specific Services
// ==========================================
class AuthService extends ApiClient {
    constructor(baseURL, useMock = false) {
        super(baseURL, useMock);
    }

    async login(email, password) {
        if (this.useMock) {
            return this._mockLogin(email, password);
        }

        const options = {
            method: 'POST',
            headers: super.getHeaders(false),
            body: JSON.stringify({ email, password })
        };
        const response = await super.request('/auth/login', options);
        if (response.data && response.data.token) {
            localStorage.setItem('jwt_token', response.data.token);
            localStorage.setItem('user_name', response.data.name);
        }
        return response;
    }

    _mockLogin(email, password) {
        if (email === MOCK_DATA.validUser.email && password === MOCK_DATA.validUser.password) {
            const mockToken = 'mock_jwt_token_' + Date.now();
            localStorage.setItem('jwt_token', mockToken);
            localStorage.setItem('user_name', 'Student User');
            return { success: true, data: { token: mockToken, name: 'Student User' } };
        } else {
            throw new Error('Invalid credentials. Use student@example.com / password123');
        }
    }

    logout() {
        localStorage.removeItem('jwt_token');
        localStorage.removeItem('user_name');
    }

    isAuthenticated() {
        return !!localStorage.getItem('jwt_token');
    }
}

class ExpenseService extends ApiClient {
    constructor(baseURL, useMock = false) {
        super(baseURL, useMock);
    }

    async getAllExpenses(page = 0, size = 50) {
        if (this.useMock) {
            return this._mockGetExpenses(page, size);
        }
        return await super.request(`/expenses?page=${page}&size=${size}`, {
            headers: super.getHeaders(true)
        });
    }

    async addExpense(expenseRequest) {
        if (this.useMock) {
            return this._mockAddExpense(expenseRequest);
        }
        return await super.request('/expenses', {
            method: 'POST',
            headers: super.getHeaders(true),
            body: JSON.stringify(expenseRequest)
        });
    }

    async deleteExpense(id) {
        if (this.useMock) {
            return this._mockDeleteExpense(id);
        }
        return await super.request(`/expenses/${id}`, {
            method: 'DELETE',
            headers: super.getHeaders(true)
        });
    }

    _mockGetExpenses(page = 0, size = 50) {
        const items = MOCK_DATA.expenses.slice(page * size, (page + 1) * size);
        return {
            success: true,
            data: {
                content: items,
                totalElements: MOCK_DATA.expenses.length,
                totalPages: Math.ceil(MOCK_DATA.expenses.length / size)
            }
        };
    }

    _mockAddExpense(expenseRequest) {
        const newExpense = {
            id: Math.max(...MOCK_DATA.expenses.map(e => e.id), 0) + 1,
            ...expenseRequest
        };
        // Add to the top of the array so it shows up first
        MOCK_DATA.expenses.unshift(newExpense);
        return { success: true, data: newExpense };
    }

    _mockDeleteExpense(id) {
        MOCK_DATA.expenses = MOCK_DATA.expenses.filter(e => e.id !== id);
        return { success: true, data: { id } };
    }
}

// ==========================================
// 3. UI Controller (DOM Management)
// ==========================================
const authService = new AuthService(CONFIG.API_BASE_URL, CONFIG.USE_MOCK_MODE);
const expenseService = new ExpenseService(CONFIG.API_BASE_URL, CONFIG.USE_MOCK_MODE);

class AppController {
    constructor() {
        this.cacheDOM();
        this.bindEvents();
        this.checkAuthState();
    }

    cacheDOM() {
        this.authView = document.getElementById('auth-view');
        this.dashboardView = document.getElementById('dashboard-view');
        this.loginForm = document.getElementById('login-form');
        this.expenseForm = document.getElementById('expense-form');
        this.expenseTbody = document.getElementById('expense-tbody');
        this.totalExpensesEl = document.getElementById('total-expenses');
        this.totalBudgetEl = document.getElementById('total-budget');
        this.userGreetingEl = document.getElementById('user-greeting');
        this.budgetStatusEl = document.getElementById('budget-status');
        this.categoryBreakdownEl = document.getElementById('category-breakdown');
        
        // Filter & Limit elements
        this.dateFilterInput = document.getElementById('date-filter');
        this.resetFilterBtn = document.getElementById('reset-filter');
        this.budgetLimitInput = document.getElementById('budget-limit');
        
        this.filteredExpenses = [];
        this.allExpenses = [];
        
        // State variables for custom limits and active category clicks
        this.currentTotalBudget = this.budgetLimitInput ? parseInt(this.budgetLimitInput.value) : INITIAL_TOTAL_BUDGET; 
        this.activeCategoryId = null; 
    }

    bindEvents() {
        this.loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        this.expenseForm.addEventListener('submit', (e) => this.handleAddExpense(e));
        document.getElementById('logout-btn').addEventListener('click', () => this.handleLogout());
        
        // Bound Filter & Limit Events
        this.dateFilterInput.addEventListener('change', () => this.updateView());
        this.resetFilterBtn.addEventListener('click', () => this.handleResetFilter());
        
        if(this.budgetLimitInput) {
            this.budgetLimitInput.addEventListener('input', (e) => this.handleLimitChange(e));
        }
    }

    checkAuthState() {
        if (authService.isAuthenticated()) {
            this.showDashboard();
            this.loadDashboardData();
        } else {
            this.showLogin();
        }
    }

    showLogin() {
        this.dashboardView.classList.remove('active');
        this.authView.classList.add('active');
    }

    showDashboard() {
        this.authView.classList.remove('active');
        this.dashboardView.classList.add('active');
        this.userGreetingEl.innerText = `Hello, ${localStorage.getItem('user_name') || 'Student'}`;
    }

    async handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorEl = document.getElementById('login-error');

        try {
            await authService.login(email, password);
            errorEl.innerText = '';
            this.checkAuthState();
        } catch (error) {
            errorEl.innerText = error.message || 'Login failed. Check credentials.';
        }
    }

    handleLogout() {
        authService.logout();
        this.checkAuthState();
    }

    async loadDashboardData() {
        try {
            const response = await expenseService.getAllExpenses();
            this.allExpenses = response.data.content;
            
            // FIX: Only set default month if input is empty, otherwise just update the view
            if (!this.dateFilterInput.value) {
                this.setDefaultMonth(); 
            } else {
                this.updateView(); 
            }
        } catch (error) {
            console.error("Failed to load expenses.");
            this.handleLogout();
        }
    }

    async handleAddExpense(e) {
        e.preventDefault();
        
        const expenseData = {
            title: document.getElementById('title').value,
            amount: parseFloat(document.getElementById('amount').value),
            expenseDate: document.getElementById('date').value,
            categoryId: parseInt(document.getElementById('category').value),
            notes: document.getElementById('notes').value
        };

        try {
            await expenseService.addExpense(expenseData);
            this.expenseForm.reset();
            // This will now properly pull the fresh data without resetting your filters
            this.loadDashboardData(); 
        } catch (error) {
            alert("Error adding expense: " + error.message);
        }
    }

    async handleDelete(id) {
        if(confirm("Are you sure you want to delete this expense?")) {
            try {
                await expenseService.deleteExpense(id);
                this.loadDashboardData();
            } catch (error) {
                alert("Error deleting expense");
            }
        }
    }

    renderExpenses(expenses) {
        this.expenseTbody.innerHTML = '';
        expenses.forEach(exp => {
            const categoryName = CATEGORIES[exp.categoryId]?.name || `Cat ${exp.categoryId}`;
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${exp.expenseDate}</td>
                <td>${exp.title}</td>
                <td>${categoryName}</td>
                <td>₹${exp.amount.toFixed(2)}</td>
                <td>
                    <button class="btn-danger" onclick="app.handleDelete(${exp.id})">Delete</button>
                </td>
            `;
            this.expenseTbody.appendChild(tr);
        });
    }

    calculateTotals(monthExpenses) {
        const total = monthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
        this.totalExpensesEl.innerText = `₹${total.toFixed(2)}`;
        
        const budgetStatus = this.getBudgetStatus(total);
        this.budgetStatusEl.innerText = budgetStatus.status;
        this.budgetStatusEl.className = `amount ${budgetStatus.class}`;
        
        this.renderCategoryBreakdown(monthExpenses);
    }

    calculateCategoryTotals(expenses) {
        const categoryTotals = {};
        Object.keys(CATEGORIES).forEach(id => categoryTotals[id] = 0);
        
        expenses.forEach(exp => {
            if (categoryTotals.hasOwnProperty(exp.categoryId)) {
                categoryTotals[exp.categoryId] += exp.amount;
            }
        });
        
        return categoryTotals;
    }

    getBudgetStatus(totalSpent) {
        const percentageUsed = (totalSpent / this.currentTotalBudget) * 100;
        
        if (percentageUsed <= 50) {
            return { status: '✨ Below Budget', class: 'text-best' };
        } else if (percentageUsed <= 80) {
            return { status: '👍 In Budget', class: 'text-good' };
        } else {
            return { status: '⚠️ Out of Budget', class: 'text-bad' };
        }
    }

    getCategoryStatus(spent, budget) {
        const percentageUsed = (spent / budget) * 100;
        
        if (percentageUsed <= 50) {
            return { status: 'Below Budget', class: 'best' };
        } else if (percentageUsed <= 80) {
            return { status: 'In Budget', class: 'good' };
        } else {
            return { status: 'Out of Budget', class: 'bad' };
        }
    }

    renderCategoryBreakdown(expenses) {
        const categoryTotals = this.calculateCategoryTotals(expenses);
        this.categoryBreakdownEl.innerHTML = '';
        
        Object.entries(CATEGORIES).forEach(([id, category]) => {
            const spent = categoryTotals[id];
            const budget = category.budget;
            const percentageUsed = (spent / budget) * 100;
            const statusInfo = this.getCategoryStatus(spent, budget);
            
            const card = document.createElement('div');
            card.className = `category-card ${statusInfo.class}`;
            
            // Highlight the active card
            card.style.cursor = 'pointer';
            card.style.transition = 'transform 0.2s, box-shadow 0.2s';
            if (this.activeCategoryId === parseInt(id)) {
                card.style.boxShadow = '0 0 0 3px #333';
                card.style.transform = 'scale(1.02)';
            }
            
            // Card Click Event
            card.onclick = () => this.handleCategoryClick(parseInt(id));

            card.innerHTML = `
                <h4>${category.name}</h4>
                <div class="spent">₹${spent.toFixed(2)}</div>
                <div class="budget">Budget: ₹${budget.toFixed(2)}</div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${Math.min(percentageUsed, 100)}%"></div>
                </div>
                <div style="font-size: 0.85rem; margin-bottom: 0.5rem;">
                    ${percentageUsed.toFixed(1)}% used
                </div>
                <span class="status-badge">${statusInfo.status}</span>
            `;
            this.categoryBreakdownEl.appendChild(card);
        });
    }

    // ==========================================
    // UNIFIED VIEW & FILTER LOGIC
    // ==========================================

    handleLimitChange(e) {
        this.currentTotalBudget = parseInt(e.target.value);
        this.totalBudgetEl.innerText = `₹${this.currentTotalBudget.toFixed(2)}`;
        this.updateView(); 
    }

    handleCategoryClick(categoryId) {
        if (this.activeCategoryId === categoryId) {
            this.activeCategoryId = null; // Toggle off
        } else {
            this.activeCategoryId = categoryId; // Toggle on
            
            // FIX: Smooth scroll to the table so the user sees the detailed view!
            const listSection = document.querySelector('.list-section');
            if (listSection) {
                listSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
        this.updateView();
    }

    setDefaultMonth() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        this.dateFilterInput.value = `${year}-${month}`;
        this.updateView();
    }

    handleResetFilter() {
        this.dateFilterInput.value = '';
        this.activeCategoryId = null; 
        this.updateView();
    }

    updateView() {
        // 1. Filter by Date 
        const selectedMonth = this.dateFilterInput.value;
        let monthData = this.allExpenses;
        
        if (selectedMonth) {
            monthData = this.allExpenses.filter(exp => exp.expenseDate.startsWith(selectedMonth));
        }
        
        this.filteredExpenses = monthData;

        // 2. Update Top Cards & Category Cards
        this.calculateTotals(this.filteredExpenses);

        // 3. Filter Table Data by Category 
        let tableData = this.filteredExpenses;
        const tableTitle = document.querySelector('.list-header h3');

        if (this.activeCategoryId) {
            tableData = tableData.filter(exp => exp.categoryId === this.activeCategoryId);
            
            // FIX: Change the table title to clearly indicate the detailed view
            if(tableTitle) tableTitle.innerText = `Detailed View: ${CATEGORIES[this.activeCategoryId].name}`;
        } else {
            if(tableTitle) tableTitle.innerText = 'Recent Expenses';
        }
        
        // 4. Render Table
        this.renderExpenses(tableData);
    }
}

// Initialize Application
const app = new AppController();