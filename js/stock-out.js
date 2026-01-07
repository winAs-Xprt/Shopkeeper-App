// ========================================
// STOCK OUT - COMPLETE JAVASCRIPT
// ======================================== 

// Global State
let allProducts = [];
let filteredProducts = [];
let selectedProduct = null;
let stockOutHistory = [];
let currentHistoryPage = 1;
const itemsPerPage = 5;
let currentView = 'grid';

// Dummy Data
const DUMMY_PRODUCTS = [
  {
    id: 1,
    productName: 'Wireless Headphones',
    productCode: 'PRD-ELC-001',
    category: 'Electronics',
    currentQuantity: 150,
    minimumQuantity: 50,
    rackLocation: 'A-12-B',
    productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop'
  },
  {
    id: 2,
    productName: 'Ergonomic Office Chair',
    productCode: 'PRD-FUR-002',
    category: 'Furniture',
    currentQuantity: 45,
    minimumQuantity: 20,
    rackLocation: 'B-08-C',
    productImage: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&h=200&fit=crop'
  },
  {
    id: 3,
    productName: 'Dell Laptop 15 inch',
    productCode: 'PRD-ELC-003',
    category: 'Electronics',
    currentQuantity: 78,
    minimumQuantity: 30,
    rackLocation: 'A-15-A',
    productImage: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=200&h=200&fit=crop'
  },
  {
    id: 4,
    productName: 'Water Bottle',
    productCode: 'PRD-ACC-004',
    category: 'Accessories',
    currentQuantity: 200,
    minimumQuantity: 100,
    rackLocation: 'C-05-D',
    productImage: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&h=200&fit=crop'
  },
  {
    id: 5,
    productName: 'Running Shoes',
    productCode: 'PRD-ACC-005',
    category: 'Accessories',
    currentQuantity: 65,
    minimumQuantity: 40,
    rackLocation: 'C-12-B',
    productImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop'
  },
  {
    id: 6,
    productName: 'Notebook A4',
    productCode: 'PRD-OTH-006',
    category: 'Others',
    currentQuantity: 300,
    minimumQuantity: 150,
    rackLocation: 'D-03-A',
    productImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200&h=200&fit=crop'
  },
  {
    id: 7,
    productName: 'Mechanical Keyboard',
    productCode: 'PRD-ELC-007',
    category: 'Electronics',
    currentQuantity: 32,
    minimumQuantity: 20,
    rackLocation: 'A-10-C',
    productImage: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200&h=200&fit=crop'
  },
  {
    id: 8,
    productName: 'Standing Desk',
    productCode: 'PRD-FUR-008',
    category: 'Furniture',
    currentQuantity: 18,
    minimumQuantity: 10,
    rackLocation: 'B-05-A',
    productImage: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=200&h=200&fit=crop'
  }
];

const DUMMY_HISTORY = [
  {
    id: 1,
    productName: 'Wireless Headphones',
    quantityIssued: 20,
    previousStock: 170,
    currentStock: 150,
    issuedTo: 'Production Team A',
    dateTime: 'Jan 03, 2026, 09:45 AM',
    reason: 'Equipment for new project'
  },
  {
    id: 2,
    productName: 'Office Chair',
    quantityIssued: 10,
    previousStock: 55,
    currentStock: 45,
    issuedTo: 'New Office Setup',
    dateTime: 'Jan 03, 2026, 08:30 AM',
    reason: 'Office expansion - Floor 3'
  },
  {
    id: 3,
    productName: 'Dell Laptop',
    quantityIssued: 5,
    previousStock: 83,
    currentStock: 78,
    issuedTo: 'IT Department',
    dateTime: 'Jan 02, 2026, 03:20 PM',
    reason: 'New employee onboarding'
  },
  {
    id: 4,
    productName: 'Water Bottle',
    quantityIssued: 50,
    previousStock: 250,
    currentStock: 200,
    issuedTo: 'Sales Team',
    dateTime: 'Jan 02, 2026, 11:15 AM',
    reason: 'Client meeting supplies'
  },
  {
    id: 5,
    productName: 'Mechanical Keyboard',
    quantityIssued: 8,
    previousStock: 40,
    currentStock: 32,
    issuedTo: 'Development Team',
    dateTime: 'Jan 01, 2026, 02:30 PM',
    reason: 'Keyboard replacement'
  },
  {
    id: 6,
    productName: 'Running Shoes',
    quantityIssued: 15,
    previousStock: 80,
    currentStock: 65,
    issuedTo: 'Sports Event',
    dateTime: 'Jan 01, 2026, 10:00 AM',
    reason: 'Annual company marathon'
  },
  {
    id: 7,
    productName: 'Notebook A4',
    quantityIssued: 100,
    previousStock: 400,
    currentStock: 300,
    issuedTo: 'All Departments',
    dateTime: 'Dec 31, 2025, 04:00 PM',
    reason: 'Monthly office supplies'
  },
  {
    id: 8,
    productName: 'Standing Desk',
    quantityIssued: 3,
    previousStock: 21,
    currentStock: 18,
    issuedTo: 'Executive Office',
    dateTime: 'Dec 30, 2025, 01:45 PM',
    reason: 'Office furniture upgrade'
  }
];

// ========================================
// INITIALIZATION
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  console.log('Stock Out Page Loading...');
  
  allProducts = [...DUMMY_PRODUCTS];
  filteredProducts = [...DUMMY_PRODUCTS];
  stockOutHistory = [...DUMMY_HISTORY];
  
  renderProducts();
  renderHistory();
  
  showToast('Stock Out page loaded successfully!', 'success');
});

// ========================================
// RENDER FUNCTIONS
// ========================================
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const emptyState = document.getElementById('emptyState');
  
  if (!grid) return;
  
  if (filteredProducts.length === 0) {
    grid.style.display = 'none';
    if (emptyState) emptyState.style.display = 'flex';
    return;
  }
  
  grid.style.display = 'grid';
  if (emptyState) emptyState.style.display = 'none';
  
  if (currentView === 'list') {
    grid.classList.add('list-view');
  } else {
    grid.classList.remove('list-view');
  }
  
  grid.innerHTML = filteredProducts.map(product => {
    const isLowStock = product.currentQuantity <= product.minimumQuantity;
    
    return `
      <div class="product-card" onclick="openStockOutModal(${product.id})">
        <div class="product-image-wrapper">
          <img src="${product.productImage}" alt="${product.productName}" class="product-image">
        </div>
        <div class="product-content">
          <div class="product-header">
            <div class="product-info-text">
              <div class="product-name">${product.productName}</div>
              <div class="product-code">${product.productCode}</div>
            </div>
            <div class="product-category">${product.category}</div>
          </div>
          <div class="product-stock-info">
            <div class="stock-item">
              <span class="stock-label">Current Stock</span>
              <span class="stock-value ${isLowStock ? 'low' : ''}">${product.currentQuantity}</span>
            </div>
            <div class="stock-item">
              <span class="stock-label">Min Stock</span>
              <span class="stock-value">${product.minimumQuantity}</span>
            </div>
          </div>
          <div class="product-action">
            <button class="btn-stock-out" onclick="event.stopPropagation(); openStockOutModal(${product.id})">
              <i class="fas fa-arrow-up"></i>
              Issue Stock
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderHistory() {
  const tbody = document.getElementById('historyTableBody');
  if (!tbody) return;
  
  const startIndex = (currentHistoryPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const pageData = stockOutHistory.slice(startIndex, endIndex);
  
  tbody.innerHTML = pageData.map(item => `
    <tr>
      <td><strong>${item.productName}</strong></td>
      <td><span class="text-warning" style="font-weight: 700;">-${item.quantityIssued}</span></td>
      <td>${item.previousStock}</td>
      <td><strong>${item.currentStock}</strong></td>
      <td>${item.issuedTo}</td>
      <td>${item.dateTime}</td>
      <td>${item.reason}</td>
    </tr>
  `).join('');
  
  renderPagination();
}

function renderPagination() {
  const totalPages = Math.ceil(stockOutHistory.length / itemsPerPage);
  const paginationNumbers = document.getElementById('historyPaginationNumbers');
  const prevBtn = document.getElementById('prevHistoryBtn');
  const nextBtn = document.getElementById('nextHistoryBtn');
  
  if (!paginationNumbers) return;
  
  if (prevBtn) prevBtn.disabled = currentHistoryPage === 1;
  if (nextBtn) nextBtn.disabled = currentHistoryPage === totalPages;
  
  let pages = [];
  
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else {
    if (currentHistoryPage <= 3) {
      pages = [1, 2, 3, 4, '...', totalPages];
    } else if (currentHistoryPage >= totalPages - 2) {
      pages = [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    } else {
      pages = [1, '...', currentHistoryPage - 1, currentHistoryPage, currentHistoryPage + 1, '...', totalPages];
    }
  }
  
  paginationNumbers.innerHTML = pages.map(page => {
    if (page === '...') {
      return '<span style="padding: 0 8px; color: var(--text-muted);">...</span>';
    }
    return `
      <button class="page-number-btn ${page === currentHistoryPage ? 'active' : ''}" 
              onclick="goToHistoryPage(${page})">
        ${page}
      </button>
    `;
  }).join('');
}

function goToHistoryPage(page) {
  currentHistoryPage = page;
  renderHistory();
}

function previousHistoryPage() {
  if (currentHistoryPage > 1) {
    currentHistoryPage--;
    renderHistory();
  }
}

function nextHistoryPage() {
  const totalPages = Math.ceil(stockOutHistory.length / itemsPerPage);
  if (currentHistoryPage < totalPages) {
    currentHistoryPage++;
    renderHistory();
  }
}

// ========================================
// SEARCH AND FILTER
// ========================================
function searchProducts() {
  const searchTerm = document.getElementById('productSearch')?.value.toLowerCase() || '';
  const searchClearBtn = document.getElementById('searchClearBtn');
  
  if (searchClearBtn) {
    searchClearBtn.style.display = searchTerm ? 'flex' : 'none';
  }
  
  filterProducts();
}

function clearSearch() {
  const searchInput = document.getElementById('productSearch');
  const searchClearBtn = document.getElementById('searchClearBtn');
  
  if (searchInput) searchInput.value = '';
  if (searchClearBtn) searchClearBtn.style.display = 'none';
  
  filterProducts();
}

function filterProducts() {
  const searchTerm = document.getElementById('productSearch')?.value.toLowerCase() || '';
  const category = document.getElementById('categoryFilter')?.value || '';
  const stockLevel = document.getElementById('stockFilter')?.value || '';
  
  filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.productName.toLowerCase().includes(searchTerm) || 
                         product.productCode.toLowerCase().includes(searchTerm);
    const matchesCategory = !category || product.category === category;
    
    let matchesStock = true;
    if (stockLevel === 'low') {
      matchesStock = product.currentQuantity <= product.minimumQuantity;
    } else if (stockLevel === 'normal') {
      matchesStock = product.currentQuantity > product.minimumQuantity && 
                     product.currentQuantity <= product.minimumQuantity * 2;
    } else if (stockLevel === 'high') {
      matchesStock = product.currentQuantity > product.minimumQuantity * 2;
    }
    
    return matchesSearch && matchesCategory && matchesStock;
  });
  
  renderProducts();
}

// ========================================
// VIEW TOGGLE
// ========================================
function toggleView(view) {
  currentView = view;
  const gridViewBtn = document.getElementById('gridViewBtn');
  const listViewBtn = document.getElementById('listViewBtn');
  
  if (view === 'grid') {
    gridViewBtn?.classList.add('active');
    listViewBtn?.classList.remove('active');
  } else {
    listViewBtn?.classList.add('active');
    gridViewBtn?.classList.remove('active');
  }
  
  renderProducts();
}

// ========================================
// STOCK OUT MODAL
// ========================================
function openStockOutModal(productId) {
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;
  
  selectedProduct = product;
  
  document.getElementById('modalProductImage').src = product.productImage;
  document.getElementById('modalProductName').textContent = product.productName;
  document.getElementById('modalProductCode').textContent = `Code: ${product.productCode}`;
  document.getElementById('modalProductCategory').textContent = product.category;
  
  document.getElementById('modalCurrentStock').textContent = `${product.currentQuantity} units`;
  document.getElementById('modalMinStock').textContent = `${product.minimumQuantity} units`;
  document.getElementById('modalRackLocation').textContent = product.rackLocation;
  document.getElementById('modalCategoryFull').textContent = product.category;
  
  document.getElementById('quantityInput').value = 1;
  document.getElementById('issuedTo').value = '';
  document.getElementById('stockOutReason').value = '';
  
  updateStockPreview();
  
  const modal = document.getElementById('stockOutModal');
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeStockOutModal() {
  const modal = document.getElementById('stockOutModal');
  modal.classList.remove('show');
  document.body.style.overflow = 'auto';
  selectedProduct = null;
}

function incrementQuantity() {
  const input = document.getElementById('quantityInput');
  const currentValue = parseInt(input.value) || 0;
  input.value = currentValue + 1;
  updateStockPreview();
}

function decrementQuantity() {
  const input = document.getElementById('quantityInput');
  const currentValue = parseInt(input.value) || 0;
  if (currentValue > 1) {
    input.value = currentValue - 1;
    updateStockPreview();
  }
}

function setQuantity(amount) {
  const input = document.getElementById('quantityInput');
  const currentValue = parseInt(input.value) || 0;
  input.value = currentValue + amount;
  updateStockPreview();
}

function updateStockPreview() {
  if (!selectedProduct) return;
  
  const quantity = parseInt(document.getElementById('quantityInput')?.value) || 0;
  const currentStock = selectedProduct.currentQuantity;
  const remainingStock = currentStock - quantity;
  
  document.getElementById('previewCurrentStock').textContent = currentStock;
  document.getElementById('previewIssuingStock').textContent = quantity;
  document.getElementById('previewRemainingStock').textContent = remainingStock;
}

function confirmStockOut() {
  if (!selectedProduct) return;
  
  const quantity = parseInt(document.getElementById('quantityInput')?.value) || 0;
  const issuedTo = document.getElementById('issuedTo')?.value.trim() || '';
  const reason = document.getElementById('stockOutReason')?.value.trim() || '';
  
  if (quantity <= 0) {
    showToast('Please enter a valid quantity', 'warning');
    return;
  }
  
  if (!issuedTo) {
    showToast('Please enter who is receiving the stock', 'warning');
    return;
  }
  
  if (!reason) {
    showToast('Please enter the reason for stock issue', 'warning');
    return;
  }
  
  if (quantity > selectedProduct.currentQuantity) {
    showToast('Insufficient stock! Cannot issue more than available quantity', 'error');
    return;
  }
  
  const productIndex = allProducts.findIndex(p => p.id === selectedProduct.id);
  if (productIndex !== -1) {
    const previousStock = allProducts[productIndex].currentQuantity;
    allProducts[productIndex].currentQuantity -= quantity;
    
    stockOutHistory.unshift({
      id: stockOutHistory.length + 1,
      productName: selectedProduct.productName,
      quantityIssued: quantity,
      previousStock: previousStock,
      currentStock: allProducts[productIndex].currentQuantity,
      issuedTo: issuedTo,
      dateTime: new Date().toLocaleString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric', 
        hour: 'numeric', 
        minute: 'numeric', 
        hour12: true 
      }),
      reason: reason
    });
    
    filteredProducts = [...allProducts];
    renderProducts();
    renderHistory();
    
    showToast(`Successfully issued ${quantity} units of ${selectedProduct.productName}`, 'success');
    closeStockOutModal();
  }
}

// ========================================
// UTILITY FUNCTIONS
// ========================================
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    sidebar.classList.toggle('open');
  }
}

function logout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.clear();
    showToast('Logging out...', 'info');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1000);
  }
}

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  
  if (!toast || !toastMessage) return;
  
  toast.classList.remove('success', 'error', 'warning', 'info');
  toast.classList.add(type);
  
  let icon = '';
  switch(type) {
    case 'success':
      icon = '<i class="fas fa-check-circle"></i>';
      break;
    case 'error':
      icon = '<i class="fas fa-times-circle"></i>';
      break;
    case 'warning':
      icon = '<i class="fas fa-exclamation-triangle"></i>';
      break;
    case 'info':
      icon = '<i class="fas fa-info-circle"></i>';
      break;
    default:
      icon = '<i class="fas fa-check-circle"></i>';
  }
  
  toastMessage.innerHTML = icon + ' ' + message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

document.addEventListener('click', function(e) {
  const modal = document.getElementById('stockOutModal');
  if (e.target === modal) {
    closeStockOutModal();
  }
});

document.addEventListener('click', function(e) {
  const sidebar = document.getElementById('sidebar');
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  
  if (window.innerWidth <= 768 && 
      sidebar && 
      !sidebar.contains(e.target) && 
      mobileBtn && 
      !mobileBtn.contains(e.target)) {
    sidebar.classList.remove('open');
  }
});
