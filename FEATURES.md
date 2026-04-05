# 💰 Finance Dashboard UI - Enhanced Edition

A comprehensive, interactive finance dashboard built with React, TypeScript, and Vite. This project demonstrates modern frontend development practices including component architecture, state management, role-based access control, and responsive design.

## ✨ Key Features

### 1. **Dashboard Overview**
- **Summary Cards**: Display Total Balance, Income, Expenses, and Investment Value
- **Income vs Expenses Chart**: Interactive bar chart showing 6-month trend using Recharts
- **Expense Breakdown**: Pie chart visualizing spending by category
- **Responsive Grid Layout**: Automatically adapts to different screen sizes

### 2. **Transactions Section**
- **Complete Transaction List**: View all financial transactions with details
- **Advanced Filtering**: 
  - Search by description or category
  - Filter by transaction type (Income/Expense)
  - Sort by date or amount
- **Expandable Details**: Click to view additional transaction information
- **Admin Features**: Add, edit, and delete transactions (Admin role only)
- **Real-time Updates**: Immediately see changes when transactions are modified

### 3. **Role-Based Access Control (RBAC)**
Two distinct user roles with different permissions:

#### 👁️ **Viewer Role**
- View all financial data and reports
- No ability to modify data
- Read-only access to transactions
- Can only see existing information

#### ⚙️ **Admin Role**
- Full access to all features
- Add new transactions via modal
- Delete existing transactions
- Modify financial records
- Access all management features

**Role Toggle**: Select roles from the dropdown in the header to switch between Viewer and Admin modes

### 4. **Insights & Analytics Section**
Automatically calculated insights from your financial data:
- **Top Spending Category**: Identifies your highest expense category
- **Savings Rate**: Calculates percentage of income saved (with quality indicator)
- **Average Transaction**: Shows mean transaction amount and total count
- **Balance**: Current net position (Income - Expenses)
- **Monthly Comparison**: Table showing income, expenses, and net for recent months
- **Smart Tips**: Helpful suggestions for better financial management

### 5. **Investment Portfolio**
- **Portfolio Summary**: View total investment value and overall gains/losses
- **Stock Holdings**: Detailed table of stocks with:
  - Current price and quantity
  - Total value and unrealized gains
  - Percentage change indicators
- **Visual Indicators**: Color-coded gains (green) and losses (red)

### 6. **Accounts Management**
- View all account types (Checking, Savings, Investment)
- Display account balances with visual icons
- Account-specific information and status

### 7. **Settings Page**
- **Role Information**: Display current role and permissions
- **Notification Preferences**: Customize email and alert settings
- **Display Settings**: Toggle dashboard features and appearance

## 🏗️ Technical Architecture

### **State Management**
- **React Context API**: Global state management for:
  - User role
  - Transaction data
  - CRUD operations

### **Component Structure**
```
src/
├── components/           # Reusable UI components
│   ├── Header.tsx       # Top navigation with role selector
│   ├── Sidebar.tsx      # Navigation menu
│   ├── RoleToggle.tsx   # Role switcher
│   ├── Insights.tsx     # Analytics & insights
│   ├── TransactionList.tsx  # Transaction management
│   ├── OverviewCards.tsx    # KPI summary cards
│   ├── IncomeExpenseChart.tsx  # Revenue chart
│   ├── ExpensePieChart.tsx     # Expense breakdown
│   ├── InvestmentPortfolio.tsx # Stock holdings
│   ├── AccountCard.tsx         # Account display
│   └── AddTransactionModal.tsx # Transaction form
├── context/             # React Context
│   └── DashboardContext.tsx
├── types/              # TypeScript interfaces
│   └── index.ts
├── data/               # Mock data
│   └── mockData.ts
└── App.tsx            # Root component
```

### **Technology Stack**
- **React 19.2.4**: UI library
- **TypeScript**: Type safety
- **Vite 8.0.1**: Build tool
- **Recharts 3.8.1**: Data visualization
- **Lucide React 1.7.0**: Icons
- **CSS3**: Modern styling with variables and Grid/Flexbox

## 🎨 Design Features

- **Professional Color Scheme**: Purple gradient theme (#667eea, #764ba2)
- **Consistent Spacing**: Grid-based layout system
- **Smooth Animations**: Transitions and hover effects
- **Accessible Components**: Semantic HTML and ARIA labels
- **Dark Mode Ready**: CSS variables for easy theming

## 📱 Responsive Design

- **Desktop**: Full-featured layout (1400px max-width)
- **Tablet**: Optimized grid columns and spacing
- **Mobile**: Single-column layout, collapsible sidebar (70px width)
- **Touch-friendly**: Larger buttons and tap targets

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm 7.x or higher

### Installation
```bash
cd /Users/vikashverma/Project/Assignment
npm install
```

### Running the Application
```bash
npm run dev
```

The dashboard will be available at **http://localhost:5173/** (or next available port)

### Building for Production
```bash
npm run build
```

### Linting
```bash
npm run lint
```

## 📊 Sample Data

The dashboard comes with realistic mock data including:
- **Accounts**: Checking, Savings, and Investment accounts
- **Transactions**: 8+ sample transactions across various categories
- **Investments**: 4 stock holdings with real-like data
- **Charts**: 6-month trend data
- **Categories**: 8+ expense categories with spending distribution

## 🎯 Use Cases

### As a Viewer:
1. Log in as Viewer (default)
2. Explore dashboard summaries
3. View all transactions and filter them
4. Check investment portfolio
5. Read financial insights

### As an Admin:
1. Switch role to Admin in header dropdown
2. Click "Add Transaction" button
3. Fill in transaction details
4. View your new transaction immediately
5. Delete transactions as needed
6. Access all data management features

## ✅ Requirements Met

✅ **Dashboard Overview**: Summary cards with KPIs  
✅ **Time-based Visualization**: Income vs Expenses chart  
✅ **Categorical Visualization**: Expense breakdown pie chart  
✅ **Transactions Section**: Complete list with filtering/search  
✅ **Sorting & Filtering**: By type, amount, date, and text search  
✅ **Role-Based UI**: Viewer vs Admin with different capabilities  
✅ **Insights Section**: Analytics with spending analysis  
✅ **State Management**: React Context with proper structure  
✅ **Responsive Design**: Works on all screen sizes  
✅ **Empty States**: Graceful handling of no-data scenarios  

## 🔮 Future Enhancements

- Backend API integration
- Authentication system
- Data persistence (database)
- Budget tracking and alerts
- Recurring transactions
- Export to CSV/PDF
- Dark mode toggle
- Multi-currency support
- Transaction categories customization

## 📝 Code Quality

- **TypeScript**: Full type safety
- **ESLint**: Code quality checks
- **Component Best Practices**: Reusable, well-documented components
- **Performance**: Optimized renders with useMemo
- **Accessibility**: ARIA labels and semantic HTML

## 🎓 Learning Outcomes

This project demonstrates:
- Modern React patterns and hooks
- TypeScript for type-safe development
- State management with Context API
- Component composition and reusability
- CSS Grid and Flexbox layouts
- Chart integration and data visualization
- Form handling and validation
- Modal dialogs and user interactions
- Responsive design principles
- Professional UI/UX practices

---

Built with ❤️ using React, TypeScript, and Vite
