const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  // Invoice APIs
  saveInvoice: (data) => ipcRenderer.invoke('save-invoice', data),
  getInvoices: () => ipcRenderer.invoke('get-invoices'),
  getInvoiceDetails: (id) => ipcRenderer.invoke('get-invoice-details', id),
  deleteInvoice: (id) => ipcRenderer.invoke('delete-invoice', id),
  printInvoice: (id) => ipcRenderer.invoke('print-invoice', id),

  // Income APIs
  addIncome: (data) => ipcRenderer.invoke('add-income', data),
  getIncomeList: () => ipcRenderer.invoke('get-income-list'),
  deleteIncome: (id) => ipcRenderer.invoke('delete-income', id),

  // Expense APIs
  addExpense: (data) => ipcRenderer.invoke('add-expense', data),
  getExpensesList: () => ipcRenderer.invoke('get-expenses-list'),
  deleteExpense: (id) => ipcRenderer.invoke('delete-expense', id),

  // Profit/Loss APIs
  getProfitLoss: () => ipcRenderer.invoke('get-profit-loss')
});
