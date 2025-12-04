# POS System - Desktop Application

A comprehensive Point-of-Sale (POS) system built with Electron that allows you to:
- **Create and manage invoices** with items, prices, quantities, and discounts
- **Track income and expenses** with detailed categorization
- **Calculate profit/loss** with real-time financial dashboard
- **Print invoices** directly to paper
- **Persistent data storage** using SQLite database

## Features

### 📄 Invoice Management
- Create invoices with customer details
- Add multiple items with description, price, and quantity
- Apply discounts (percentage-based)
- Print invoices in professional format
- View invoice history
- Automatic invoice number generation

### 💰 Income Tracking
- Record income entries with descriptions and amounts
- Categorize income (Sales, Service, Investment, Other)
- Track by date
- View all income records
- Delete records as needed

### 💸 Expense Tracking
- Record expense entries with descriptions and amounts
- Categorize expenses (Utilities, Rent, Salary, Equipment, Transportation, Other)
- Track by date
- View all expense records
- Delete records as needed

### 📊 Financial Dashboard
- Real-time profit/loss calculation
- Total income display
- Total expense display
- Visual indicators for profit (green) and loss (red)
- Summary view of all financial data

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- Windows 10+ (for Windows), macOS 10.12+, or Ubuntu 16.04+

### Installation Steps

1. **Navigate to project directory**
   ```bash
   cd electron-invoice
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the application**
   ```bash
   npm start
   ```

## Building for Distribution

### Create Windows Installer
```bash
npm run dist
```

This will create:
- NSIS installer (.exe)
- Portable executable (.exe)

### Create package without installer
```bash
npm run pack
```

## Database

The application uses SQLite for data persistence. The database is stored at:
```
%APPDATA%\Local\POSSystem\pos_system.db
```

### Database Tables
- **invoices** - Stores invoice headers
- **invoice_items** - Stores individual items in invoices
- **income** - Stores income records
- **expenses** - Stores expense records

## Usage Guide

### Creating an Invoice

1. Navigate to the **Invoice** tab
2. Enter Invoice Number (auto-generated or custom)
3. Select invoice date
4. Enter customer name in "Bill To"
5. Click **+ Add Item** to add products/services
6. For each item, enter:
   - Item Title
   - Description (optional)
   - Price per unit
   - Quantity
7. Set discount percentage (if applicable)
8. Add notes (optional)
9. Click **Save Invoice** to store
10. Click **Print Invoice** to print

### Adding Income

1. Navigate to the **Income** tab
2. Enter description (e.g., "Daily Sales")
3. Enter amount
4. Select category
5. Select date
6. Click **Add Income**

### Adding Expenses

1. Navigate to the **Expense** tab
2. Enter description
3. Enter amount
4. Select category
5. Select date
6. Click **Add Expense**

### Viewing Financial Dashboard

1. Navigate to the **Dashboard** tab
2. View stat cards showing:
   - Total Income
   - Total Expense
   - Profit/Loss (with color indicator)
3. Click **Refresh Dashboard** to update in real-time

## File Structure

```
electron-invoice/
├── main.js                 # Main Electron process & database
├── preload.js             # IPC bridge
├── package.json           # Dependencies and scripts
├── src/
│   ├── index.html         # UI markup
│   ├── renderer.js        # Main application logic
│   └── styles.css         # Styling
└── README.md              # This file
```

## Technical Stack

- **Electron** - Desktop application framework
- **SQLite3** - Database for persistent storage
- **Vanilla JavaScript** - No external UI framework
- **CSS3** - Modern styling with flexbox and grid

## Keyboard Shortcuts

- `Ctrl+Q` - Exit application
- `Ctrl+R` - Reload application

## Troubleshooting

### Database not found
- The database will be created automatically on first run
- Check permissions in `%APPDATA%\Local\POSSystem\`

### Cannot print
- Ensure you have a printer configured in Windows
- Check print preview before printing

### Application won't start
- Delete `node_modules` folder
- Run `npm install` again
- Ensure Node.js is properly installed

### npm install fails on sqlite3
- You may need to install Windows Build Tools or Visual Studio Build Tools
- Or use: `npm install --global node-gyp` then `npm install`

## Future Enhancements

- Multi-currency support
- Customer database
- Recurring invoices
- Tax calculations
- PDF export
- Email invoice delivery
- Advanced reporting
- Cloud backup

## License

MIT License - Feel free to use this for personal or commercial projects

## Support

For issues or questions:
1. Check the console for error messages (Ctrl+R to reload)
2. Verify all fields are properly filled
3. Ensure SQLite database has proper permissions

---

**Version:** 1.0.0  
**Last Updated:** December 2025
