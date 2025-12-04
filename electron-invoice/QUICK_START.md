## Quick Start Guide - POS System

### ⚡ First Time Setup (5 minutes)

1. **Open PowerShell or Command Prompt** in the `electron-invoice` folder

2. **Install dependencies**
   ```bash
   npm install
   ```
   (This downloads all required packages including SQLite and Electron)

3. **Start the application**
   ```bash
   npm start
   ```
   The POS System window will open!

---

## 📋 What You Can Do

### Create Invoices
- Click the **Invoice** button in the sidebar
- Add items with name, description, price, and quantity
- Apply a discount percentage if needed
- **Save Invoice** to store in database
- **Print Invoice** for receipts

### Track Income
- Click the **Income** button
- Enter description, amount, category, and date
- **Add Income** to record it
- View all income history below

### Track Expenses  
- Click the **Expense** button
- Enter description, amount, category, and date
- **Add Expense** to record it
- View all expense history below

### View Dashboard
- Click the **Dashboard** button
- See your total income, expenses, and profit/loss
- Green = Profit, Red = Loss
- **Refresh Dashboard** anytime for latest totals

---

## 📊 Example Workflow

**Scenario: You sold 2 laptops, paid rent, and want to check profit**

1. **Create Invoice**
   - Invoice Number: `INV-001`
   - Bill To: `John Smith`
   - Add Item: "Laptop" | Price: 800 | Qty: 2
   - Total: $1600
   - **Save Invoice** ✓

2. **Record Expense**
   - Description: "Office Rent"
   - Amount: 500
   - Category: "Rent"
   - **Add Expense** ✓

3. **Check Dashboard**
   - Income: $1600 (from invoice totals)
   - Expense: $500
   - Profit: $1100 ✓

---

## 💾 Where is My Data?

All data is stored in a database on your computer:
```
C:\Users\[YourUsername]\AppData\Local\POSSystem\pos_system.db
```

This folder is created automatically on first use.

---

## 🖨️ Printing Invoices

1. Create and save an invoice
2. Click **Print Invoice**
3. System print dialog opens
4. Select your printer
5. Click **Print**

**Tip:** Test with PDF printer first to see the format before printing on paper.

---

## ❌ Common Issues

**Q: "npm install" gives errors**  
A: Try these steps:
```bash
npm install -g npm@latest
npm cache clean --force
npm install
```

**Q: Application won't start**  
A: Press `Ctrl+R` to reload, or close and run `npm start` again

**Q: Where are my invoices?**  
A: Click the Invoice tab and scroll down to see "Invoice History"

**Q: Can I export data?**  
A: Currently data is stored in SQLite. You can view it in the app. Export feature coming soon!

---

## 🎯 Next Steps

1. ✓ Install the app
2. ✓ Create your first invoice
3. ✓ Add some income/expense records
4. ✓ Check your profit/loss on dashboard
5. ✓ Print a test invoice

---

## 📞 Need Help?

- Check that all form fields are filled
- Make sure dates are selected
- For printing, verify printer is connected
- The console shows detailed error messages (reload app if needed)

---

**Version:** 1.0.0  
**Happy accounting! 📊💰**
