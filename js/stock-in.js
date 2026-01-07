// ========================================
// STOCK IN
// ======================================== 

// Global State
let allProducts = [];
let filteredProducts = [];
let selectedProduct = null;
let stockInHistory = [];
let currentHistoryPage = 1;
const itemsPerPage = 5;
let currentView = 'grid'; // 'grid' or 'list'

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
    quantityAdded: 50,
    previousStock: 100,
    currentStock: 150,
    addedBy: 'John Smith',
    dateTime: 'Jan 03, 2026, 09:30 AM',
    reason: 'New vendor shipment received'
  },
  {
    id: 2,
    productName: 'Office Chair',
    quantityAdded: 25,
    previousStock: 20,
    currentStock: 45,
    addedBy: 'Sarah Johnson',
    dateTime: 'Jan 03, 2026, 08:15 AM',
    reason: 'Purchase order PO-2026-001'
  },
  {
    id: 3,
    productName: 'Dell Laptop',
    quantityAdded: 15,
    previousStock: 63,
    currentStock: 78,
    addedBy: 'Mike Brown',
    dateTime: 'Jan 02, 2026, 04:45 PM',
    reason: 'Bulk order delivery'
  },
  {
    id: 4,
    productName: 'Water Bottle',
    quantityAdded: 100,
    previousStock: 100,
    currentStock: 200,
    addedBy: 'Emily Davis',
    dateTime: 'Jan 02, 2026, 02:20 PM',
    reason: 'Monthly stock replenishment'
  },
  {
    id: 5,
    productName: 'Mechanical Keyboard',
    quantityAdded: 20,
    previousStock: 12,
    currentStock: 32,
    addedBy: 'John Smith',
    dateTime: 'Jan 01, 2026, 11:30 AM',
    reason: 'Vendor delivery'
  },
  {
    id: 6,
    productName: 'Running Shoes',
    quantityAdded: 30,
    previousStock: 35,
    currentStock: 65,
    addedBy: 'Sarah Johnson',
    dateTime: 'Jan 01, 2026, 09:00 AM',
    reason: 'Restocking low inventory'
  },
  {
    id: 7,
    productName: 'Notebook A4',
    quantityAdded: 150,
    previousStock: 150,
    currentStock: 300,
    addedBy: 'Mike Brown',
    dateTime: 'Dec 31, 2025, 03:30 PM',
    reason: 'Bulk purchase for new quarter'
  },
  {
    id: 8,
    productName: 'Standing Desk',
    quantityAdded: 8,
    previousStock: 10,
    currentStock: 18,
    addedBy: 'Emily Davis',
    dateTime: 'Dec 30, 2025, 01:15 PM',
    reason: 'Additional order'
  }
];

// ========================================
// INITIALIZATION
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  console.log('Stock In Page Loading...');
  
  allProducts = [...DUMMY_PRODUCTS];
  filteredProducts = [...DUMMY_PRODUCTS];
  stockInHistory = [...DUMMY_HISTORY];
  
  renderProducts();
  renderHistory();
  
  showToast('Stock In page loaded successfully!', 'success');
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
  
  // Apply view class
  if (currentView === 'list') {
    grid.classList.add('list-view');
  } else {
    grid.classList.remove('list-view');
  }
  
  grid.innerHTML = filteredProducts.map(product => {
    const isLowStock = product.currentQuantity <= product.minimumQuantity;
    
    return `
      <div class="product-card" onclick="openStockInModal(${product.id})">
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
            <button class="btn-stock-in" onclick="event.stopPropagation(); openStockInModal(${product.id})">
              <i class="fas fa-plus"></i>
              Increase Stock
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
  const pageData = stockInHistory.slice(startIndex, endIndex);
  
  tbody.innerHTML = pageData.map(item => `
    <tr>
      <td><strong>${item.productName}</strong></td>
      <td><span class="text-success" style="font-weight: 700;">+${item.quantityAdded}</span></td>
      <td>${item.previousStock}</td>
      <td><strong>${item.currentStock}</strong></td>
      <td>${item.addedBy}</td>
      <td>${item.dateTime}</td>
      <td>${item.reason}</td>
    </tr>
  `).join('');
  
  renderPagination();
}

function renderPagination() {
  const totalPages = Math.ceil(stockInHistory.length / itemsPerPage);
  const paginationNumbers = document.getElementById('historyPaginationNumbers');
  const prevBtn = document.getElementById('prevHistoryBtn');
  const nextBtn = document.getElementById('nextHistoryBtn');
  
  if (!paginationNumbers) return;
  
  // Disable/enable buttons
  if (prevBtn) prevBtn.disabled = currentHistoryPage === 1;
  if (nextBtn) nextBtn.disabled = currentHistoryPage === totalPages;
  
  // Generate page numbers
  let pages = [];
  
  if (totalPages <= 5) {
    // Show all pages
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else {
    // Show smart pagination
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
  const totalPages = Math.ceil(stockInHistory.length / itemsPerPage);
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
// STOCK IN MODAL
// ========================================
function openStockInModal(productId) {
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;
  
  selectedProduct = product;
  
  // Populate modal with complete details
  document.getElementById('modalProductImage').src = product.productImage;
  document.getElementById('modalProductName').textContent = product.productName;
  document.getElementById('modalProductCode').textContent = `Code: ${product.productCode}`;
  document.getElementById('modalProductCategory').textContent = product.category;
  
  // Complete product information
  document.getElementById('modalCurrentStock').textContent = `${product.currentQuantity} units`;
  document.getElementById('modalMinStock').textContent = `${product.minimumQuantity} units`;
  document.getElementById('modalRackLocation').textContent = product.rackLocation;
  document.getElementById('modalCategoryFull').textContent = product.category;
  
  // Reset quantity
  document.getElementById('quantityInput').value = 1;
  document.getElementById('stockInReason').value = '';
  
  updateStockPreview();
  
  // Show modal
  const modal = document.getElementById('stockInModal');
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeStockInModal() {
  const modal = document.getElementById('stockInModal');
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
  const newStock = currentStock + quantity;
  
  document.getElementById('previewCurrentStock').textContent = currentStock;
  document.getElementById('previewAddingStock').textContent = quantity;
  document.getElementById('previewNewStock').textContent = newStock;
}

function confirmStockIn() {
  if (!selectedProduct) return;
  
  const quantity = parseInt(document.getElementById('quantityInput')?.value) || 0;
  const reason = document.getElementById('stockInReason')?.value.trim() || 'Stock increase';
  
  if (quantity <= 0) {
    showToast('Please enter a valid quantity', 'warning');
    return;
  }
  
  // Update product stock
  const productIndex = allProducts.findIndex(p => p.id === selectedProduct.id);
  if (productIndex !== -1) {
    const previousStock = allProducts[productIndex].currentQuantity;
    allProducts[productIndex].currentQuantity += quantity;
    
    // Add to history
    stockInHistory.unshift({
      id: stockInHistory.length + 1,
      productName: selectedProduct.productName,
      quantityAdded: quantity,
      previousStock: previousStock,
      currentStock: allProducts[productIndex].currentQuantity,
      addedBy: 'Current User',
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
    
    // Update displays
    filteredProducts = [...allProducts];
    renderProducts();
    renderHistory();
    
    showToast(`Successfully added ${quantity} units to ${selectedProduct.productName}`, 'success');
    closeStockInModal();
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

// Close modal when clicking outside
document.addEventListener('click', function(e) {
  const modal = document.getElementById('stockInModal');
  if (e.target === modal) {
    closeStockInModal();
  }
});

// Close sidebar on mobile when clicking outside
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
