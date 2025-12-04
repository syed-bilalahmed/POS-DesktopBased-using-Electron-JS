# 📁 File Guide - POS System

## Quick Navigation

**NEW TO THE PROJECT?**  
→ Start with: **START_HERE.md** (5 min read)

**WANT TO GET RUNNING?**  
→ Follow: **QUICK_START.md** (installation steps)

**NEED FULL DETAILS?**  
→ Read: **README_NEW.md** (complete documentation)

---

## 📚 Documentation Files

### START_HERE.md ⭐ **READ FIRST**
- **What:** Overview and quick reference
- **Why:** One-page summary of everything
- **Read Time:** 3 minutes
- **Contains:**
  - Project overview
  - 3-step getting started
  - File structure
  - Troubleshooting
  - Quick reference card

### QUICK_START.md ⭐ **SETUP GUIDE**
- **What:** Step-by-step installation guide
- **Why:** Fastest way to get running
- **Read Time:** 5 minutes
- **Contains:**
  - Installation steps
  - Common workflow example
  - Tips and tricks
  - FAQ answers

### README_NEW.md ⭐ **FULL DOCUMENTATION**
- **What:** Complete feature guide
- **Why:** All details about every feature
- **Read Time:** 15 minutes
- **Contains:**
  - Feature descriptions
  - Installation & setup
  - Building for distribution
  - Database schema
  - Usage guide
  - Troubleshooting

### BUILD_SUMMARY.md
- **What:** What was built (technical)
- **Why:** Understand architecture
- **Read Time:** 10 minutes
- **Contains:**
  - Feature checklist
  - File structure
  - Database schema
  - Data flow
  - Technology stack
  - Next steps

### FEATURES.md
- **What:** Visual feature overview
- **Why:** See what it looks like
- **Read Time:** 10 minutes
- **Contains:**
  - ASCII UI layouts
  - Features explained
  - Workflows
  - Color scheme
  - Sample data flow
  - Capabilities table

### COMPLETE_SUMMARY.md
- **What:** Comprehensive project summary
- **Why:** Everything in one detailed document
- **Read Time:** 20 minutes
- **Contains:**
  - Complete feature list
  - Full file structure
  - Database schema details
  - Technical flow diagrams
  - Security features
  - Performance metrics
  - Pre-launch checklist

---

## 💻 Application Core Files

### main.js (330 lines)
- **Purpose:** Electron main process & backend
- **Handles:**
  - ✅ Application window creation
  - ✅ SQLite database setup
  - ✅ Invoice CRUD (Create, Read, Update, Delete)
  - ✅ Income/Expense CRUD
  - ✅ Profit/Loss calculations
  - ✅ IPC handlers
  - ✅ Printing functionality
  - ✅ Menu creation
- **Key Functions:**
  - `initializeDatabase()` - Sets up SQLite
  - `createTables()` - Creates database tables
  - `createWindow()` - Opens app window
  - IPC handlers for all operations
- **Database:** Creates pos_system.db on first run

### preload.js (23 lines)
- **Purpose:** Security bridge between renderer and main
- **Handles:**
  - ✅ Exposes safe API methods
  - ✅ Context isolation
  - ✅ IPC communication
- **Exposes:**
  - Invoice APIs (save, get, delete, print)
  - Income APIs (add, get, delete)
  - Expense APIs (add, get, delete)
  - Dashboard API (get profit/loss)
- **Why Needed:** Security - keeps renderer sandboxed

### package.json
- **Purpose:** Project configuration and dependencies
- **Contains:**
  - Project metadata
  - NPM scripts (start, build, pack)
  - Dependencies (electron, sqlite3, moment)
  - Build configuration for electron-builder
- **Key Scripts:**
  - `npm start` - Launch application
  - `npm run dist` - Create Windows installer
  - `npm run pack` - Create portable app
- **Installed By:** `npm install`

---

## 🎨 User Interface Files

### src/index.html
- **Purpose:** Complete HTML markup for UI
- **Contains:**
  - Sidebar navigation (4 tabs)
  - Invoice tab (form + history)
  - Income tab (form + list)
  - Expense tab (form + list)
  - Dashboard tab (stats + summary)
  - Print template (hidden)
- **Structure:**
  - Navigation sidebar
  - Main content area
  - 4 tab sections
  - Responsive grid layout
- **Lines:** ~400

### src/renderer.js (~550 lines)
- **Purpose:** All frontend logic and interactivity
- **Handles:**
  - Tab navigation switching
  - Invoice creation & management
  - Income/Expense forms
  - Database communication via IPC
  - Data validation
  - UI updates
  - Print functionality
  - Dashboard calculations
- **Key Functions:**
  - `setupTabNavigation()` - Handle tab switches
  - `createInvoiceRow()` - Add dynamic form rows
  - `updateInvoiceTotals()` - Calculate totals
  - `saveInvoice()` - Save to database
  - `printInvoice()` - Print invoice
  - `loadInvoiceHistory()` - Display saved invoices
  - `addIncome()` - Add income record
  - `addExpense()` - Add expense record
  - `updateDashboard()` - Show profit/loss
- **Events:** Handles all button clicks, form inputs, etc.

### src/styles.css (~600 lines)
- **Purpose:** Professional styling and layouts
- **Contains:**
  - Global styles
  - Sidebar styling
  - Form layouts
  - Table styling
  - Dashboard cards
  - Print styles
  - Responsive design
  - Animations
- **Features:**
  - CSS Grid for layouts
  - Flexbox for alignment
  - Media queries for mobile
  - CSS animations
  - Color variables
  - Professional typography
- **Color Scheme:** Blue, Green, Red, Gray

---

## 🔧 Setup & Verification Files

### verify-install.bat
- **Purpose:** Windows installation verification
- **Run:** Double-click in Windows Explorer
- **Checks:**
  - Node.js installed
  - npm installed
  - Dependencies installed
  - All required files present
  - Electron present
  - SQLite3 present
- **Output:** Pass/Fail with helpful errors

### verify-install.sh
- **Purpose:** Linux/Mac installation verification
- **Run:** `bash verify-install.sh` in terminal
- **Same checks as .bat file above**

---

## 📦 Generated Folders (After Setup)

### node_modules/
- **Auto-Created By:** `npm install`
- **Contains:** All npm packages
- **Size:** ~200MB
- **What's In There:**
  - electron (desktop framework)
  - sqlite3 (database)
  - moment.js (date handling)
  - 200+ other dependencies
- **Note:** Don't commit to git, listed in .gitignore

### dist/
- **Auto-Created By:** `npm run dist`
- **Contains:**
  - POSSystem-Setup.exe (installer)
  - POSSystem.exe (portable)
- **Share:** Send .exe files to users
- **Users Can:** Run directly without npm/node

---

## 📍 Data Storage Location

### Database File Location
```
Windows:  C:\Users\[YourName]\AppData\Local\POSSystem\pos_system.db
Mac:      ~/Library/Application Support/POSSystem/pos_system.db
Linux:    ~/.local/share/POSSystem/pos_system.db
```

### Created By:** Application on first run
**Contains:** All invoices, income, expense records
**Format:** SQLite 3 database file
**Backup:** Copy entire folder to backup data

---

## 📋 File Dependencies

```
START APPLICATION
   └─ main.js
      ├─ package.json (get dependencies)
      ├─ preload.js (IPC bridge)
      └─ src/index.html (UI markup)
         ├─ src/renderer.js (loads automatically)
         └─ src/styles.css (loads automatically)
            └─ Calls IPC methods to main.js
               └─ main.js accesses SQLite database
```

---

## 🎯 Typical Workflow

```
FIRST TIME:
1. Read: START_HERE.md (2 min)
2. Run: npm install (2 min)
3. Run: npm start (instant)

DAILY USE:
1. Click Invoice tab
2. Add items, save, print
3. Add income/expense records
4. Check dashboard for profit/loss

BUILDING FOR USERS:
1. Run: npm run dist
2. Share: dist/POSSystem-Setup.exe
3. Users: Run .exe and use immediately
```

---

## 🔍 File Size Reference

| File | Size | Purpose |
|------|------|---------|
| main.js | 10 KB | Backend |
| preload.js | 1 KB | Security |
| index.html | 15 KB | UI markup |
| renderer.js | 20 KB | Logic |
| styles.css | 25 KB | Styling |
| package.json | 1 KB | Config |
| node_modules/ | 200 MB | Dependencies |
| Installed App | 50 MB | Total |

---

## 📚 Reading Order

### For Quick Start (10 minutes total)
1. **START_HERE.md** (3 min)
2. **QUICK_START.md** (7 min)
3. Run `npm install` & `npm start`

### For Complete Understanding (30 minutes total)
1. **START_HERE.md** (3 min)
2. **README_NEW.md** (15 min)
3. **BUILD_SUMMARY.md** (10 min)
4. **FEATURES.md** (5 min)

### For Developers (60 minutes total)
1. All above documentation (30 min)
2. Read main.js (15 min)
3. Read src/renderer.js (10 min)
4. Read src/styles.css (5 min)

---

## ✅ File Checklist

Before running, verify you have:

- ✅ main.js
- ✅ preload.js
- ✅ package.json
- ✅ src/index.html
- ✅ src/renderer.js
- ✅ src/styles.css
- ✅ Documentation files (optional but helpful)
- ✅ verify-install scripts (optional)

All present? Then you're ready!

---

## 🚀 Next Steps

1. **Choose your path:**
   - Quick? → Read QUICK_START.md
   - Complete? → Read README_NEW.md
   - Overview? → Read START_HERE.md

2. **Install:** `npm install`

3. **Run:** `npm start`

4. **Try It:** Create first invoice

5. **Build:** `npm run dist` (for sharing)

---

## 📞 Can't Find Something?

| Looking For | File |
|-------------|------|
| Getting started | QUICK_START.md |
| Complete guide | README_NEW.md |
| Features list | BUILD_SUMMARY.md |
| Visual overview | FEATURES.md |
| One-page summary | START_HERE.md |
| Everything detailed | COMPLETE_SUMMARY.md |
| This guide | FILE_GUIDE.md (this file) |

---

**Happy developing! 🚀**

Version: 1.0.0
Created: December 2025
Status: ✅ Complete
