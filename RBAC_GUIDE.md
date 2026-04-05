# Role-Based Access Control (RBAC) Guide

## 🔐 Overview

The Finance Dashboard implements a simple but effective role-based access control system that demonstrates how different user roles interact with the same application differently.

## 👥 Roles

### 1. **Viewer** (Read-Only Access)
- **Icon**: 👁️
- **Badge Color**: Light Blue
- **Default Role**: Yes
- **Capabilities**:
  - View dashboard summary
  - View all transactions
  - Search and filter transactions
  - Expand transaction details
  - View investment portfolio
  - View accounts
  - View financial insights
  - Access settings

- **Restrictions**:
  - ❌ Cannot add transactions
  - ❌ Cannot edit transactions
  - ❌ Cannot delete transactions
  - ❌ "Add Transaction" button is hidden

### 2. **Admin** (Full Access)
- **Icon**: ⚙️
- **Badge Color**: Light Red
- **Capabilities**:
  - All Viewer capabilities PLUS:
  - ✅ Add new transactions via modal
  - ✅ Delete existing transactions
  - ✅ Edit transaction details
  - ✅ See delete buttons on each transaction
  - ✅ Access "Add Transaction" button
  - ✅ Manage transaction data

## 🔄 Switching Roles

### Method 1: Header Dropdown
1. Look at the top-right of the header
2. Find the role selector dropdown
3. Click on it
4. Select "👁️ Viewer" or "⚙️ Admin"
5. UI updates immediately

### Method 2: Settings Page
1. Click "Settings" in sidebar
2. View your current role and permissions
3. Description of what you can do with your role

## 📋 Feature Comparison

| Feature | Viewer | Admin |
|---------|--------|-------|
| View Dashboard | ✅ | ✅ |
| View Transactions | ✅ | ✅ |
| Search Transactions | ✅ | ✅ |
| Filter Transactions | ✅ | ✅ |
| Sort Transactions | ✅ | ✅ |
| Expand Transaction Details | ✅ | ✅ |
| Add Transaction | ❌ | ✅ |
| Edit Transaction | ❌ | ✅ |
| Delete Transaction | ❌ | ✅ |
| View Insights | ✅ | ✅ |
| View Portfolio | ✅ | ✅ |
| View Accounts | ✅ | ✅ |
| Access Settings | ✅ | ✅ |

## 🎬 Step-by-Step Examples

### Example 1: Viewer Workflow
```
1. Dashboard loads in Viewer mode
2. User sees all data but no action buttons
3. Can search/filter transactions
4. Click transaction to expand details
5. Cannot add or delete transactions
6. Can browse reports and insights
```

### Example 2: Admin Workflow
```
1. User switches to Admin in header dropdown
2. "Add Transaction" button appears on dashboard
3. Can click any transaction's delete icon (🗑️)
4. Click "Add Transaction" to open modal
5. Fill in transaction details:
   - Description
   - Amount
   - Type (Income/Expense)
   - Category
   - Date
6. Submit to add transaction
7. New transaction appears in list immediately
8. Can delete by clicking the red delete button
```

## 🔐 Implementation Details

### Context API Integration
```typescript
// DashboardContext provides:
- userRole: 'viewer' | 'admin'
- setUserRole: (role) => void
- transactions: Transaction[]
- addTransaction: (transaction) => void
- editTransaction: (id, transaction) => void
- deleteTransaction: (id) => void
```

### UI Rendering Based on Role
```typescript
// Header shows role badge
<RoleToggle />  // Role selector

// Transactions show actions only for admin
{userRole === 'admin' && <DeleteButton />}

// Dashboard shows add button for admin only
{userRole === 'admin' && <AddTransactionButton />}

// Settings explain role permissions
{userRole === 'admin' && <AdminPermissions />}
```

## 💡 Real-World Applications

This RBAC pattern is used in:
- **Financial Apps**: Different permissions for customers, advisors, admins
- **Project Management**: Viewer, Editor, Manager roles
- **E-commerce**: Customer, Seller, Admin roles
- **CMS**: Reader, Editor, Administrator roles
- **Enterprise Software**: Multiple granular roles and permissions

## 🧪 Testing the RBAC

### Test Scenario 1: Viewer Limitations
1. Start in Viewer mode (default)
2. Try to find "Add Transaction" button → Not visible
3. Hover over transaction → No delete button
4. Try to modify any data → Cannot
5. Switch to Admin → Features appear

### Test Scenario 2: Admin Privileges
1. Switch to Admin mode
2. Click "Add Transaction"
3. Fill in details:
   ```
   Description: "Test Transaction"
   Amount: 50.00
   Type: Expense
   Category: Food & Dining
   Date: Today
   ```
4. Submit → Transaction appears in list
5. Find the delete button (🗑️)
6. Click delete → Transaction removed
7. Switch back to Viewer → Button disappears

### Test Scenario 3: State Persistence
1. In Admin mode, add transaction
2. Switch to Viewer → Data still exists
3. Switch back to Admin → Transaction still there
4. Delete transaction
5. Switch roles → Deletion persists

## 🛠️ Extending RBAC

To add more roles or permissions:

1. **Update the role type**:
```typescript
export type UserRole = 'viewer' | 'admin' | 'analyst';
```

2. **Add role-specific UI**:
```typescript
{userRole === 'analyst' && <AnalyticsPanel />}
```

3. **Control features per role**:
```typescript
const canEdit = userRole === 'admin';
const canView = ['viewer', 'admin', 'analyst'].includes(userRole);
```

## 📊 Current Implementation

### Files Involved
- `src/context/DashboardContext.tsx` - State management
- `src/components/Header.tsx` - Role display
- `src/components/RoleToggle.tsx` - Role selector
- `src/components/TransactionList.tsx` - Role-based rendering
- `src/App.tsx` - Feature gates

### Key Decisions
- ✅ Simple 2-role system (easy to understand)
- ✅ Frontend-only implementation (for demo)
- ✅ Immediate role switching (no page reload)
- ✅ Visual indicators (badges, buttons)
- ✅ Consistent state management

---

**Note**: This is a frontend demonstration. In production, role-based access should be enforced on the backend with proper authentication and authorization.
