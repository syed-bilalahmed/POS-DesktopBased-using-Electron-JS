const { app, BrowserWindow, ipcMain, dialog, Menu } = require('electron');
const path = require('path');
const fs = require('fs').promises;
const sqlite3 = require('sqlite3').verbose();
const os = require('os');

// Database setup
const dbPath = path.join(os.homedir(), 'AppData', 'Local', 'POSSystem', 'pos_system.db');
const dbDir = path.dirname(dbPath);

let db;

async function initializeDatabase() {
  try {
    await fs.mkdir(dbDir, { recursive: true });
    
    return new Promise((resolve, reject) => {
      db = new sqlite3.Database(dbPath, (err) => {
        if (err) {
          console.error('Database connection error:', err);
          reject(err);
        } else {
          console.log('Connected to SQLite database');
          createTables();
          resolve();
        }
      });
    });
  } catch (err) {
    console.error('Failed to initialize database:', err);
  }
}

function createTables() {
  db.serialize(() => {
    // Invoices table
    db.run(`
      CREATE TABLE IF NOT EXISTS invoices (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        invoice_number TEXT UNIQUE,
        bill_to TEXT,
        invoice_date TEXT,
        subtotal REAL,
        discount REAL,
        total REAL,
        notes TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        is_printed BOOLEAN DEFAULT 0
      )
    `);

    // Invoice items table
    db.run(`
      CREATE TABLE IF NOT EXISTS invoice_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        invoice_id INTEGER,
        item_title TEXT,
        item_description TEXT,
        price REAL,
        quantity INTEGER,
        total REAL,
        FOREIGN KEY (invoice_id) REFERENCES invoices(id)
      )
    `);

    // Income table
    db.run(`
      CREATE TABLE IF NOT EXISTS income (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        description TEXT,
        amount REAL,
        date TEXT,
        category TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Expense table
    db.run(`
      CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        description TEXT,
        amount REAL,
        date TEXT,
        category TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
  });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    }
  });

  win.loadFile(path.join(__dirname, 'src', 'index.html'));
  
  // Create application menu
  createMenu();
}

function createMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'Exit',
          accelerator: 'CmdOrCtrl+Q',
          click: () => {
            app.quit();
          }
        }
      ]
    },
    {
      label: 'View',
      submenu: [
        {
          label: 'Reload',
          accelerator: 'CmdOrCtrl+R',
          click: (item, focusedWindow) => {
            focusedWindow.reload();
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

app.whenReady().then(async () => {
  await initializeDatabase();
  createWindow();
  
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') {
    if (db) db.close();
    app.quit();
  }
});

// IPC Handlers for Invoice Management
ipcMain.handle('save-invoice', async (event, invoiceData) => {
  return new Promise((resolve) => {
    db.run(
      `INSERT INTO invoices (invoice_number, bill_to, invoice_date, subtotal, discount, total, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [invoiceData.invoiceNumber, invoiceData.billTo, invoiceData.invoiceDate, 
       invoiceData.subtotal, invoiceData.discount, invoiceData.total, invoiceData.notes],
      function(err) {
        if (err) {
          console.error('Error saving invoice:', err);
          resolve({ saved: false, error: err.message });
        } else {
          const invoiceId = this.lastID;
          
          // Save invoice items
          let itemsSaved = 0;
          invoiceData.items.forEach(item => {
            db.run(
              `INSERT INTO invoice_items (invoice_id, item_title, item_description, price, quantity, total)
               VALUES (?, ?, ?, ?, ?, ?)`,
              [invoiceId, item.title, item.description, item.price, item.quantity, item.total],
              (err) => {
                if (err) console.error('Error saving item:', err);
                itemsSaved++;
              }
            );
          });
          
          resolve({ saved: true, invoiceId });
        }
      }
    );
  });
});

ipcMain.handle('get-invoices', async (event) => {
  return new Promise((resolve) => {
    db.all('SELECT * FROM invoices ORDER BY created_at DESC', (err, rows) => {
      if (err) {
        console.error('Error fetching invoices:', err);
        resolve([]);
      } else {
        resolve(rows || []);
      }
    });
  });
});

ipcMain.handle('get-invoice-details', async (event, invoiceId) => {
  return new Promise((resolve) => {
    db.get('SELECT * FROM invoices WHERE id = ?', [invoiceId], (err, invoice) => {
      if (err) {
        resolve(null);
      } else {
        db.all('SELECT * FROM invoice_items WHERE invoice_id = ?', [invoiceId], (err, items) => {
          resolve({ invoice, items: items || [] });
        });
      }
    });
  });
});

// IPC Handlers for Income/Expense Management
ipcMain.handle('add-income', async (event, incomeData) => {
  return new Promise((resolve) => {
    db.run(
      `INSERT INTO income (description, amount, date, category)
       VALUES (?, ?, ?, ?)`,
      [incomeData.description, incomeData.amount, incomeData.date, incomeData.category],
      function(err) {
        if (err) {
          resolve({ success: false, error: err.message });
        } else {
          resolve({ success: true, id: this.lastID });
        }
      }
    );
  });
});

ipcMain.handle('add-expense', async (event, expenseData) => {
  return new Promise((resolve) => {
    db.run(
      `INSERT INTO expenses (description, amount, date, category)
       VALUES (?, ?, ?, ?)`,
      [expenseData.description, expenseData.amount, expenseData.date, expenseData.category],
      function(err) {
        if (err) {
          resolve({ success: false, error: err.message });
        } else {
          resolve({ success: true, id: this.lastID });
        }
      }
    );
  });
});

ipcMain.handle('get-income-list', async (event) => {
  return new Promise((resolve) => {
    db.all('SELECT * FROM income ORDER BY date DESC', (err, rows) => {
      if (err) {
        console.error('Error fetching income:', err);
        resolve([]);
      } else {
        resolve(rows || []);
      }
    });
  });
});

ipcMain.handle('get-expenses-list', async (event) => {
  return new Promise((resolve) => {
    db.all('SELECT * FROM expenses ORDER BY date DESC', (err, rows) => {
      if (err) {
        console.error('Error fetching expenses:', err);
        resolve([]);
      } else {
        resolve(rows || []);
      }
    });
  });
});

ipcMain.handle('get-profit-loss', async (event) => {
  return new Promise((resolve) => {
    let totalIncome = 0;
    let totalExpense = 0;
    
    db.get('SELECT SUM(amount) as total FROM income', (err, row) => {
      if (!err && row && row.total) totalIncome = row.total;
      
      db.get('SELECT SUM(amount) as total FROM expenses', (err, row) => {
        if (!err && row && row.total) totalExpense = row.total;
        
        const profitLoss = totalIncome - totalExpense;
        resolve({
          totalIncome: totalIncome || 0,
          totalExpense: totalExpense || 0,
          profitLoss: profitLoss,
          isProfitable: profitLoss >= 0
        });
      });
    });
  });
});

ipcMain.handle('delete-income', async (event, id) => {
  return new Promise((resolve) => {
    db.run('DELETE FROM income WHERE id = ?', [id], function(err) {
      resolve({ success: !err });
    });
  });
});

ipcMain.handle('delete-expense', async (event, id) => {
  return new Promise((resolve) => {
    db.run('DELETE FROM expenses WHERE id = ?', [id], function(err) {
      resolve({ success: !err });
    });
  });
});

ipcMain.handle('delete-invoice', async (event, id) => {
  return new Promise((resolve) => {
    // First delete invoice items
    db.run('DELETE FROM invoice_items WHERE invoice_id = ?', [id], (err) => {
      if (err) {
        console.error('Error deleting invoice items:', err);
        resolve({ success: false, error: err.message });
      } else {
        // Then delete the invoice
        db.run('DELETE FROM invoices WHERE id = ?', [id], function(err) {
          if (err) {
            console.error('Error deleting invoice:', err);
            resolve({ success: false, error: err.message });
          } else {
            console.log('Invoice deleted successfully:', id);
            resolve({ success: true });
          }
        });
      }
    });
  });
});

ipcMain.handle('print-invoice', async (event, invoiceId) => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) {
    win.webContents.print({ silent: true }, (success) => {
      if (success) {
        db.run('UPDATE invoices SET is_printed = 1 WHERE id = ?', [invoiceId]);
      }
    });
  }
});
