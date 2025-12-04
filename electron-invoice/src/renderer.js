// ============================================
// POS SYSTEM - RENDERER (CLEAN VERSION)
// ============================================

// Set today's date
function setTodayDate() {
  const today = new Date().toISOString().split('T')[0];
  const invoiceDate = document.getElementById('invoiceDate');
  const incomeDate = document.getElementById('incomeDate');
  const expenseDate = document.getElementById('expenseDate');
  
  if (invoiceDate) invoiceDate.value = today;
  if (incomeDate) incomeDate.value = today;
  if (expenseDate) expenseDate.value = today;
}

// Tab Navigation
function setupTabNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const tabName = this.getAttribute('data-tab');
      const tabId = tabName + '-tab';
      
      // Hide all tabs
      document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
      });
      
      // Remove active from all links
      navLinks.forEach(l => {
        l.classList.remove('active');
      });
      
      // Show selected tab
      const selectedTab = document.getElementById(tabId);
      if (selectedTab) {
        selectedTab.classList.add('active');
      }
      
      // Mark link as active
      this.classList.add('active');
    });
  });
}

// ============================================
// INVOICE - CREATE ROW
// ============================================

function createInvoiceRow(data = {}) {
  const tr = document.createElement('tr');
  tr.className = 'invoice-item-row';
  
  // Title
  const titleTd = document.createElement('td');
  const titleInput = document.createElement('input');
  titleInput.type = 'text';
  titleInput.placeholder = 'Item name';
  titleInput.value = data.title || '';
  titleInput.className = 'item-title';
  titleTd.appendChild(titleInput);

  // Description
  const descTd = document.createElement('td');
  const descInput = document.createElement('input');
  descInput.type = 'text';
  descInput.placeholder = 'Description';
  descInput.value = data.description || '';
  descInput.className = 'item-description';
  descTd.appendChild(descInput);

  // Price
  const priceTd = document.createElement('td');
  const priceInput = document.createElement('input');
  priceInput.type = 'number';
  priceInput.placeholder = '0.00';
  priceInput.value = (data.price || 0).toFixed(2);
  priceInput.className = 'item-price';
  priceInput.min = '0';
  priceInput.step = '0.01';
  priceTd.appendChild(priceInput);

  // Quantity
  const qtyTd = document.createElement('td');
  const qtyInput = document.createElement('input');
  qtyInput.type = 'number';
  qtyInput.placeholder = '1';
  qtyInput.value = data.quantity || 1;
  qtyInput.className = 'item-quantity';
  qtyInput.min = '0';
  qtyInput.step = '1';
  qtyTd.appendChild(qtyInput);

  // Total
  const totalTd = document.createElement('td');
  totalTd.className = 'item-total';
  totalTd.textContent = 'Rs.' + (data.total || 0).toFixed(2);

  // Remove button
  const actionTd = document.createElement('td');
  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'btn-remove';
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', () => {
    tr.remove();
    updateInvoiceTotals();
  });
  actionTd.appendChild(removeBtn);

  // Assemble
  tr.appendChild(titleTd);
  tr.appendChild(descTd);
  tr.appendChild(priceTd);
  tr.appendChild(qtyTd);
  tr.appendChild(totalTd);
  tr.appendChild(actionTd);

  // Listeners for calculations
  priceInput.addEventListener('input', updateInvoiceTotals);
  qtyInput.addEventListener('input', updateInvoiceTotals);

  return tr;
}

function updateInvoiceTotals() {
  const rows = document.querySelectorAll('.invoice-item-row');
  let subtotal = 0;

  rows.forEach(row => {
    const priceInput = row.querySelector('.item-price');
    const qtyInput = row.querySelector('.item-quantity');
    const totalTd = row.querySelector('.item-total');

    const price = parseFloat(priceInput.value) || 0;
    const qty = parseInt(qtyInput.value) || 0;
    const total = price * qty;

    subtotal += total;
    totalTd.textContent = 'Rs.' + total.toFixed(2);
  });

  const subtotalInput = document.getElementById('subtotal');
  const discountInput = document.getElementById('discount');
  const grandTotalInput = document.getElementById('grandTotal');

  subtotalInput.value = 'Rs.' + subtotal.toFixed(2);

  const discountPercent = parseFloat(discountInput.value) || 0;
  const discountAmount = (subtotal * discountPercent) / 100;
  const grandTotal = subtotal - discountAmount;

  grandTotalInput.value = 'Rs.' + grandTotal.toFixed(2);
}

function collectInvoiceData() {
  const rows = document.querySelectorAll('.invoice-item-row');
  const items = [];

  rows.forEach(row => {
    const title = row.querySelector('.item-title').value.trim();
    const description = row.querySelector('.item-description').value.trim();
    const price = parseFloat(row.querySelector('.item-price').value) || 0;
    const quantity = parseInt(row.querySelector('.item-quantity').value) || 0;
    const total = price * quantity;

    if (title && quantity > 0) {
      items.push({ title, description, price, quantity, total });
    }
  });

  const invoiceNumber = document.getElementById('invoiceNumber').value.trim();
  const billTo = document.getElementById('billTo').value.trim();
  const invoiceDate = document.getElementById('invoiceDate').value;
  const notes = document.getElementById('notes').value.trim();

  const subtotalText = document.getElementById('subtotal').value;
  const subtotal = parseFloat(subtotalText.replace('Rs.', '')) || 0;

  const discount = parseFloat(document.getElementById('discount').value) || 0;

  const grandTotalText = document.getElementById('grandTotal').value;
  const total = parseFloat(grandTotalText.replace('Rs.', '')) || 0;

  return {
    invoiceNumber,
    billTo,
    invoiceDate,
    notes,
    items,
    subtotal,
    discount,
    total
  };
}

async function saveInvoice() {
  const data = collectInvoiceData();

  if (!data.invoiceNumber) {
    showMessage('invoiceMessage', 'Please enter invoice number', 'error');
    return;
  }

  if (data.items.length === 0) {
    showMessage('invoiceMessage', 'Please add at least one item', 'error');
    return;
  }

  try {
    const result = await window.api.saveInvoice(data);
    if (result.saved) {
      showMessage('invoiceMessage', 'Invoice saved successfully!', 'success');
      clearInvoiceForm();
      loadInvoiceHistory();
    } else {
      showMessage('invoiceMessage', 'Error saving invoice: ' + result.error, 'error');
    }
  } catch (err) {
    showMessage('invoiceMessage', 'Error: ' + err.message, 'error');
  }
}

function clearInvoiceForm() {
  document.getElementById('invoiceNumber').value = 'INV-' + String(Date.now()).slice(-6);
  document.getElementById('invoiceDate').value = new Date().toISOString().split('T')[0];
  document.getElementById('billTo').value = '';
  document.getElementById('notes').value = '';
  document.getElementById('discount').value = '0';
  document.getElementById('itemsBody').innerHTML = '';
  document.getElementById('subtotal').value = 'Rs.0.00';
  document.getElementById('grandTotal').value = 'Rs.0.00';
}

async function printInvoice() {
  const data = collectInvoiceData();

  if (!data.invoiceNumber || data.items.length === 0) {
    showMessage('invoiceMessage', 'Please save invoice first', 'error');
    return;
  }

  // Populate print template
  document.getElementById('printInvoiceNumber').textContent = data.invoiceNumber;
  document.getElementById('printInvoiceDate').textContent = data.invoiceDate;
  document.getElementById('printBillTo').textContent = data.billTo || 'N/A';

  const printItemsBody = document.getElementById('printItemsBody');
  printItemsBody.innerHTML = '';

  data.items.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.title}</td>
      <td>Rs.${item.price.toFixed(2)}</td>
      <td>${item.quantity}</td>
      <td>Rs.${item.total.toFixed(2)}</td>
    `;
    printItemsBody.appendChild(tr);
  });

  document.getElementById('printSubtotal').textContent = 'Rs.' + data.subtotal.toFixed(2);
  document.getElementById('printDiscount').textContent = data.discount + '%';
  document.getElementById('printGrandTotal').textContent = 'Rs.' + data.total.toFixed(2);

  if (data.notes) {
    document.getElementById('printNotesContainer').style.display = 'block';
    document.getElementById('printNotes').textContent = data.notes;
  } else {
    document.getElementById('printNotesContainer').style.display = 'none';
  }

  setTimeout(() => {
    window.print();
  }, 100);
}

async function loadInvoiceHistory() {
  try {
    const invoices = await window.api.getInvoices();
    const tbody = document.getElementById('invoiceHistoryBody');
    
    if (invoices.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center">No invoices yet</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    invoices.forEach(invoice => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${invoice.invoice_number}</td>
        <td>${invoice.bill_to || 'N/A'}</td>
        <td>${new Date(invoice.invoice_date).toLocaleDateString()}</td>
        <td>Rs.${invoice.total.toFixed(2)}</td>
        <td>
          <button class="btn btn-secondary" onclick="viewInvoice(${invoice.id})">View</button>
          <button class="btn btn-secondary" onclick="deleteInvoice(${invoice.id})">Delete</button>
        </td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error('Error loading invoice history:', err);
  }
}

async function viewInvoice(invoiceId) {
  try {
    const data = await window.api.getInvoiceDetails(invoiceId);
    const invoice = data.invoice;
    const items = data.items;

    // Populate form with invoice data
    document.getElementById('invoiceNumber').value = invoice.invoice_number;
    document.getElementById('invoiceDate').value = invoice.invoice_date;
    document.getElementById('billTo').value = invoice.bill_to;
    document.getElementById('notes').value = invoice.notes || '';
    document.getElementById('discount').value = invoice.discount;

    // Clear and add items
    document.getElementById('itemsBody').innerHTML = '';
    items.forEach(item => {
      const row = createInvoiceRow({
        title: item.item_title,
        description: item.item_description,
        price: item.price,
        quantity: item.quantity
      });
      document.getElementById('itemsBody').appendChild(row);
    });

    updateInvoiceTotals();
    // Scroll to invoice tab
    document.querySelector('[data-tab="invoice"]').click();
  } catch (err) {
    console.error('Error loading invoice:', err);
  }
}

async function deleteInvoice(invoiceId) {
  if (!confirm('Are you sure you want to delete this invoice?')) return;
  try {
    const result = await window.api.deleteInvoice(invoiceId);
    if (result.success) {
      showMessage('invoiceMessage', 'Invoice deleted successfully!', 'success');
      // Add small delay to ensure database is synced
      setTimeout(async () => {
        await loadInvoiceHistory();
        await updateDashboard();
      }, 100);
    } else {
      showMessage('invoiceMessage', 'Error deleting invoice: ' + result.error, 'error');
    }
  } catch (err) {
    showMessage('invoiceMessage', 'Error: ' + err.message, 'error');
  }
}

// ============================================
// INCOME MANAGEMENT
// ============================================

async function addIncome() {
  const description = document.getElementById('incomeDescription').value.trim();
  const amount = parseFloat(document.getElementById('incomeAmount').value);
  const category = document.getElementById('incomeCategory').value;
  const date = document.getElementById('incomeDate').value;

  if (!description || !amount || !category || !date) {
    showMessage('incomeMessage', 'Please fill in all fields', 'error');
    return;
  }

  try {
    const result = await window.api.addIncome({ description, amount, category, date });
    if (result.success) {
      showMessage('incomeMessage', 'Income added successfully!', 'success');
      document.getElementById('incomeDescription').value = '';
      document.getElementById('incomeAmount').value = '';
      document.getElementById('incomeCategory').value = '';
      document.getElementById('incomeDate').value = new Date().toISOString().split('T')[0];
      loadIncomeList();
      updateDashboard();
    } else {
      showMessage('incomeMessage', 'Error: ' + result.error, 'error');
    }
  } catch (err) {
    showMessage('incomeMessage', 'Error: ' + err.message, 'error');
  }
}

async function loadIncomeList() {
  try {
    const incomes = await window.api.getIncomeList();
    const tbody = document.getElementById('incomeListBody');

    if (incomes.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center">No income records yet</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    incomes.forEach(income => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${income.description}</td>
        <td>${income.category}</td>
        <td>Rs.${income.amount.toFixed(2)}</td>
        <td>${new Date(income.date).toLocaleDateString()}</td>
        <td><button class="btn btn-secondary" onclick="deleteIncomeRecord(${income.id})">Delete</button></td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error('Error loading income list:', err);
  }
}

async function deleteIncomeRecord(id) {
  if (!confirm('Delete this income record?')) return;
  try {
    await window.api.deleteIncome(id);
    await loadIncomeList();
    await updateDashboard();
  } catch (err) {
    console.error('Error deleting income:', err);
  }
}

// ============================================
// EXPENSE MANAGEMENT
// ============================================

async function addExpense() {
  const description = document.getElementById('expenseDescription').value.trim();
  const amount = parseFloat(document.getElementById('expenseAmount').value);
  const category = document.getElementById('expenseCategory').value;
  const date = document.getElementById('expenseDate').value;

  if (!description || !amount || !category || !date) {
    showMessage('expenseMessage', 'Please fill in all fields', 'error');
    return;
  }

  try {
    const result = await window.api.addExpense({ description, amount, category, date });
    if (result.success) {
      showMessage('expenseMessage', 'Expense added successfully!', 'success');
      document.getElementById('expenseDescription').value = '';
      document.getElementById('expenseAmount').value = '';
      document.getElementById('expenseCategory').value = '';
      document.getElementById('expenseDate').value = new Date().toISOString().split('T')[0];
      loadExpensesList();
      updateDashboard();
    } else {
      showMessage('expenseMessage', 'Error: ' + result.error, 'error');
    }
  } catch (err) {
    showMessage('expenseMessage', 'Error: ' + err.message, 'error');
  }
}

async function loadExpensesList() {
  try {
    const expenses = await window.api.getExpensesList();
    const tbody = document.getElementById('expenseListBody');

    if (expenses.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center">No expense records yet</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    expenses.forEach(expense => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${expense.description}</td>
        <td>${expense.category}</td>
        <td>Rs.${expense.amount.toFixed(2)}</td>
        <td>${new Date(expense.date).toLocaleDateString()}</td>
        <td><button class="btn btn-secondary" onclick="deleteExpenseRecord(${expense.id})">Delete</button></td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error('Error loading expenses list:', err);
  }
}

async function deleteExpenseRecord(id) {
  if (!confirm('Delete this expense record?')) return;
  try {
    await window.api.deleteExpense(id);
    await loadExpensesList();
    await updateDashboard();
  } catch (err) {
    console.error('Error deleting expense:', err);
  }
}

// ============================================
// DASHBOARD
// ============================================

async function updateDashboard() {
  try {
    const data = await window.api.getProfitLoss();

    // Update display
    document.getElementById('totalIncomeDisplay').textContent = 'Rs.' + data.totalIncome.toFixed(2);
    document.getElementById('totalExpenseDisplay').textContent = 'Rs.' + data.totalExpense.toFixed(2);

    const profitLossDisplay = document.getElementById('profitLossDisplay');
    const profitCard = document.getElementById('profitCard');
    const summaryProfitLoss = document.getElementById('summaryProfitLoss');

    profitLossDisplay.textContent = 'Rs.' + Math.abs(data.profitLoss).toFixed(2);
    
    if (data.profitLoss < 0) {
      profitLossDisplay.textContent = '-Rs.' + Math.abs(data.profitLoss).toFixed(2);
      profitCard.classList.add('loss');
      summaryProfitLoss.classList.add('loss');
    } else {
      profitCard.classList.remove('loss');
      summaryProfitLoss.classList.remove('loss');
    }

    document.getElementById('summaryIncome').textContent = 'Rs.' + data.totalIncome.toFixed(2);
    document.getElementById('summaryExpense').textContent = 'Rs.' + data.totalExpense.toFixed(2);
    summaryProfitLoss.textContent = (data.profitLoss < 0 ? '-' : '') + 'Rs.' + Math.abs(data.profitLoss).toFixed(2);

  } catch (err) {
    console.error('Error updating dashboard:', err);
  }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function showMessage(elementId, message, type) {
  const messageEl = document.getElementById(elementId);
  messageEl.textContent = message;
  messageEl.className = 'message ' + type;

  setTimeout(() => {
    messageEl.className = 'message';
  }, 4000);
}

// ============================================
// EVENT LISTENERS - INVOICE
// ============================================

document.addEventListener('DOMContentLoaded', function () {
  setTodayDate();
  setupTabNavigation();
  loadInvoiceHistory();
  loadIncomeList();
  loadExpensesList();
  updateDashboard();

  // Invoice events
  document.getElementById('addItemBtn').addEventListener('click', () => {
    const row = createInvoiceRow();
    document.getElementById('itemsBody').appendChild(row);
  });

  document.getElementById('saveBtn').addEventListener('click', saveInvoice);
  document.getElementById('printBtn').addEventListener('click', printInvoice);
  document.getElementById('clearBtn')?.addEventListener('click', clearInvoiceForm);

  // Income events
  document.getElementById('addIncomeBtn')?.addEventListener('click', addIncome);
  document.getElementById('refreshDashboardBtn')?.addEventListener('click', updateDashboard);

  // Expense events
  document.getElementById('addExpenseBtn')?.addEventListener('click', addExpense);

  // Discount change
  document.getElementById('discount').addEventListener('change', updateInvoiceTotals);

  // Add initial empty row for invoice
  const itemsBody = document.getElementById('itemsBody');
  if (itemsBody) {
    const row = createInvoiceRow();
    itemsBody.appendChild(row);
  }
});
