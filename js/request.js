// ========================================
// REQUEST - COMPLETE JAVASCRIPT (REQUESTER VERSION)
// ======================================== 

// Global State
let allRequests = [];
let filteredRequests = [];
let selectedRequest = null;
let requestHistory = [];
let currentHistoryPage = 1;
const itemsPerPage = 5;
let currentView = 'grid';

// Products available for request
const AVAILABLE_PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Headphones',
    code: 'PRD-ELC-001',
    category: 'Electronics',
    availableStock: 150,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop'
  },
  {
    id: 2,
    name: 'Ergonomic Office Chair',
    code: 'PRD-FUR-002',
    category: 'Furniture',
    availableStock: 45,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&h=200&fit=crop'
  },
  {
    id: 3,
    name: 'Dell Laptop 15 inch',
    code: 'PRD-ELC-003',
    category: 'Electronics',
    availableStock: 78,
    image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=200&h=200&fit=crop'
  },
  {
    id: 4,
    name: 'Water Bottle',
    code: 'PRD-ACC-004',
    category: 'Accessories',
    availableStock: 200,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&h=200&fit=crop'
  },
  {
    id: 5,
    name: 'Running Shoes',
    code: 'PRD-ACC-005',
    category: 'Accessories',
    availableStock: 65,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop'
  },
  {
    id: 6,
    name: 'Notebook A4',
    code: 'PRD-OTH-006',
    category: 'Stationery',
    availableStock: 300,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200&h=200&fit=crop'
  },
  {
    id: 7,
    name: 'Mechanical Keyboard',
    code: 'PRD-ELC-007',
    category: 'Electronics',
    availableStock: 32,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200&h=200&fit=crop'
  },
  {
    id: 8,
    name: 'Standing Desk',
    code: 'PRD-FUR-008',
    category: 'Furniture',
    availableStock: 18,
    image: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=200&h=200&fit=crop'
  },
  {
    id: 9,
    name: 'Monitor 24 inch',
    code: 'PRD-ELC-009',
    category: 'Electronics',
    availableStock: 25,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=200&h=200&fit=crop'
  },
  {
    id: 10,
    name: 'USB Cable Type-C',
    code: 'PRD-ACC-010',
    category: 'Accessories',
    availableStock: 500,
    image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=200&h=200&fit=crop'
  }
];

// Dummy Requests Data
const DUMMY_REQUESTS = [
  {
    id: 1,
    requestId: 'REQ-2026-001',
    productId: 1,
    productName: 'Wireless Headphones',
    productCode: 'PRD-ELC-001',
    productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop',
    quantity: 10,
    priority: 'High',
    requiredDate: '2026-01-05T10:00',
    requiredDateDisplay: 'Jan 05, 2026 10:00 AM',
    requestDate: 'Jan 03, 2026, 10:30 AM',
    status: 'Pending',
    reason: 'Equipment needed for new marketing campaign and team expansion project.',
    adminResponse: null,
    scheduledDate: null
  },
  {
    id: 2,
    requestId: 'REQ-2026-002',
    productId: 2,
    productName: 'Ergonomic Office Chair',
    productCode: 'PRD-FUR-002',
    productImage: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&h=200&fit=crop',
    quantity: 5,
    priority: 'Medium',
    requiredDate: '2026-01-06T14:00',
    requiredDateDisplay: 'Jan 06, 2026 02:00 PM',
    requestDate: 'Jan 03, 2026, 09:15 AM',
    status: 'Approved',
    reason: 'New employee onboarding - Office setup for workstation.',
    adminResponse: 'Approved. Stock available. Please collect from warehouse.',
    scheduledDate: null
  },
  {
    id: 3,
    requestId: 'REQ-2026-003',
    productId: 3,
    productName: 'Dell Laptop 15 inch',
    productCode: 'PRD-ELC-003',
    productImage: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=200&h=200&fit=crop',
    quantity: 2,
    priority: 'High',
    requiredDate: '2026-01-04T09:00',
    requiredDateDisplay: 'Jan 04, 2026 09:00 AM',
    requestDate: 'Jan 02, 2026, 04:20 PM',
    status: 'Ready to Collect',
    reason: 'Development team expansion - Need laptops for new developers.',
    adminResponse: 'Stock-out completed. Ready for collection at Warehouse Gate 2.',
    scheduledDate: null
  },
  {
    id: 4,
    requestId: 'REQ-2026-004',
    productId: 5,
    productName: 'Running Shoes',
    productCode: 'PRD-ACC-005',
    productImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop',
    quantity: 30,
    priority: 'Low',
    requiredDate: '2026-01-15T08:00',
    requiredDateDisplay: 'Jan 15, 2026 08:00 AM',
    requestDate: 'Jan 02, 2026, 02:30 PM',
    status: 'Rejected',
    reason: 'Annual company sports event - Marathon participation.',
    adminResponse: 'Event postponed. Request no longer needed as per management decision.',
    scheduledDate: null
  },
  {
    id: 5,
    requestId: 'REQ-2026-005',
    productId: 6,
    productName: 'Notebook A4',
    productCode: 'PRD-OTH-006',
    productImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200&h=200&fit=crop',
    quantity: 50,
    priority: 'Medium',
    requiredDate: '2026-01-08T11:00',
    requiredDateDisplay: 'Jan 08, 2026 11:00 AM',
    requestDate: 'Jan 02, 2026, 11:00 AM',
    status: 'Pending',
    reason: 'Monthly office supplies distribution for department.',
    adminResponse: null,
    scheduledDate: null
  }
];

const DUMMY_HISTORY = [
  {
    requestId: 'REQ-2026-003',
    productName: 'Dell Laptop 15 inch',
    quantity: 2,
    requiredDate: 'Jan 04, 2026',
    priority: 'High',
    status: 'Ready to Collect',
    response: 'Stock-out completed. Ready for collection.'
  },
  {
    requestId: 'REQ-2026-002',
    productName: 'Ergonomic Office Chair',
    quantity: 5,
    requiredDate: 'Jan 06, 2026',
    priority: 'Medium',
    status: 'Approved',
    response: 'Approved. Stock available.'
  },
  {
    requestId: 'REQ-2026-004',
    productName: 'Running Shoes',
    quantity: 30,
    requiredDate: 'Jan 15, 2026',
    priority: 'Low',
    status: 'Rejected',
    response: 'Event postponed. Request no longer needed.'
  },
  {
    requestId: 'REQ-2025-158',
    productName: 'Office Chair',
    quantity: 3,
    requiredDate: 'Dec 28, 2025',
    priority: 'Medium',
    status: 'Approved',
    response: 'Approved and collected successfully.'
  },
  {
    requestId: 'REQ-2025-157',
    productName: 'Mouse Wireless',
    quantity: 10,
    requiredDate: 'Dec 25, 2025',
    priority: 'Low',
    status: 'Approved',
    response: 'Regular maintenance replacement approved.'
  },
  {
    requestId: 'REQ-2025-156',
    productName: 'Monitor 24 inch',
    quantity: 2,
    requiredDate: 'Dec 20, 2025',
    priority: 'High',
    status: 'Rejected',
    response: 'Budget constraints - Deferred to next quarter.'
  },
  {
    requestId: 'REQ-2025-155',
    productName: 'USB Cable Type-C',
    quantity: 20,
    requiredDate: 'Dec 18, 2025',
    priority: 'Low',
    status: 'Approved',
    response: 'Standard office supplies request approved.'
  },
  {
    requestId: 'REQ-2025-154',
    productName: 'Whiteboard Large',
    quantity: 1,
    requiredDate: 'Dec 15, 2025',
    priority: 'Medium',
    status: 'Approved',
    response: 'Meeting room upgrade approved.'
  }
];

// ========================================
// INITIALIZATION
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  console.log('Request Page Loading...');
  
  allRequests = [...DUMMY_REQUESTS];
  filteredRequests = [...DUMMY_REQUESTS];
  requestHistory = [...DUMMY_HISTORY];
  
  populateProductDropdown();
  renderRequests();
  renderHistory();
  updateStats();
  
  // Set minimum datetime to now
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  document.getElementById('requiredDateTime').min = now.toISOString().slice(0, 16);
  
  showToast('Request page loaded successfully!', 'success');
});

// ========================================
// POPULATE PRODUCT DROPDOWN
// ========================================
function populateProductDropdown() {
  const select = document.getElementById('productSelect');
  if (!select) return;
  
  select.innerHTML = '<option value="">-- Choose a product --</option>';
  
  AVAILABLE_PRODUCTS.forEach(product => {
    const option = document.createElement('option');
    option.value = product.id;
    option.textContent = `${product.name} (Stock: ${product.availableStock})`;
    option.dataset.code = product.code;
    option.dataset.category = product.category;
    option.dataset.stock = product.availableStock;
    select.appendChild(option);
  });
}

function updateProductDetails() {
  const select = document.getElementById('productSelect');
  const display = document.getElementById('productInfoDisplay');
  
  if (!select || !display) return;
  
  const selectedOption = select.options[select.selectedIndex];
  
  if (select.value) {
    document.getElementById('displayProductCode').textContent = selectedOption.dataset.code;
    document.getElementById('displayAvailableStock').textContent = `${selectedOption.dataset.stock} units`;
    document.getElementById('displayCategory').textContent = selectedOption.dataset.category;
    display.style.display = 'block';
  } else {
    display.style.display = 'none';
  }
}

// ========================================
// QUANTITY CONTROLS
// ========================================
function incrementQuantity() {
  const input = document.getElementById('quantityInput');
  if (input) {
    input.value = parseInt(input.value || 1) + 1;
  }
}

function decrementQuantity() {
  const input = document.getElementById('quantityInput');
  if (input && parseInt(input.value) > 1) {
    input.value = parseInt(input.value) - 1;
  }
}

// ========================================
// UPDATE STATS
// ========================================
function updateStats() {
  const pending = allRequests.filter(r => r.status === 'Pending').length;
  const approved = allRequests.filter(r => r.status === 'Approved' || r.status === 'Ready to Collect').length;
  const total = allRequests.length;
  
  document.getElementById('pendingRequests').textContent = pending;
  document.getElementById('approvedRequests').textContent = approved;
  document.getElementById('totalRequests').textContent = total;
}

// ========================================
// RENDER FUNCTIONS
// ========================================
function renderRequests() {
  const grid = document.getElementById('requestsGrid');
  const emptyState = document.getElementById('emptyState');
  
  if (!grid) return;
  
  if (filteredRequests.length === 0) {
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
  
  grid.innerHTML = filteredRequests.map(request => {
    const priorityClass = request.priority.toLowerCase();
    const statusClass = request.status.toLowerCase().replace(' ', '-');
    
    return `
      <div class="request-card" onclick="openViewRequestModal(${request.id})">
        <div class="request-card-header">
          <div class="request-id">${request.requestId}</div>
          <div class="status-badge ${statusClass}">${request.status}</div>
        </div>
        
        <div class="request-product">
          <div class="request-product-name">${request.productName}</div>
          <div class="request-product-code">${request.productCode}</div>
        </div>
        
        <div class="request-details">
          <div class="request-detail-item">
            <span class="request-detail-label">Quantity</span>
            <span class="request-detail-value">${request.quantity} units</span>
          </div>
          <div class="request-detail-item">
            <span class="request-detail-label">Priority</span>
            <span class="request-detail-value priority-${priorityClass}">${request.priority}</span>
          </div>
          <div class="request-detail-item">
            <span class="request-detail-label">Required Date</span>
            <span class="request-detail-value">${request.requiredDateDisplay.split(' ')[0]}</span>
          </div>
          <div class="request-detail-item">
            <span class="request-detail-label">Request Date</span>
            <span class="request-detail-value">${request.requestDate.split(',')[0]}</span>
          </div>
        </div>
        
        <div class="request-reason">${request.reason}</div>
        
        <div class="request-action">
          <button class="btn-view-request" onclick="event.stopPropagation(); openViewRequestModal(${request.id})">
            <i class="fas fa-eye"></i>
            View Details
          </button>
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
  const pageData = requestHistory.slice(startIndex, endIndex);
  
  tbody.innerHTML = pageData.map(item => {
    const statusClass = item.status.toLowerCase().replace(' ', '-');
    const priorityClass = item.priority.toLowerCase();
    
    return `
      <tr>
        <td><strong style="color: var(--purple);">${item.requestId}</strong></td>
        <td>${item.productName}</td>
        <td><strong>${item.quantity}</strong></td>
        <td>${item.requiredDate}</td>
        <td><span class="priority-${priorityClass}" style="font-weight: 700;">${item.priority}</span></td>
        <td><span class="status-badge ${statusClass}">${item.status}</span></td>
        <td>${item.response}</td>
      </tr>
    `;
  }).join('');
  
  renderPagination();
}

function renderPagination() {
  const totalPages = Math.ceil(requestHistory.length / itemsPerPage);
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
  const totalPages = Math.ceil(requestHistory.length / itemsPerPage);
  if (currentHistoryPage < totalPages) {
    currentHistoryPage++;
    renderHistory();
  }
}

// ========================================
// SEARCH AND FILTER
// ========================================
function searchRequests() {
  const searchTerm = document.getElementById('requestSearch')?.value.toLowerCase() || '';
  const searchClearBtn = document.getElementById('searchClearBtn');
  
  if (searchClearBtn) {
    searchClearBtn.style.display = searchTerm ? 'flex' : 'none';
  }
  
  filterRequests();
}

function clearSearch() {
  const searchInput = document.getElementById('requestSearch');
  const searchClearBtn = document.getElementById('searchClearBtn');
  
  if (searchInput) searchInput.value = '';
  if (searchClearBtn) searchClearBtn.style.display = 'none';
  
  filterRequests();
}

function filterRequests() {
  const searchTerm = document.getElementById('requestSearch')?.value.toLowerCase() || '';
  const status = document.getElementById('statusFilter')?.value || '';
  const priority = document.getElementById('priorityFilter')?.value || '';
  
  filteredRequests = allRequests.filter(request => {
    const matchesSearch = request.productName.toLowerCase().includes(searchTerm) || 
                         request.requestId.toLowerCase().includes(searchTerm);
    const matchesStatus = !status || request.status === status;
    const matchesPriority = !priority || request.priority === priority;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });
  
  renderRequests();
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
  
  renderRequests();
}

// ========================================
// CREATE REQUEST MODAL
// ========================================
function openCreateRequestModal() {
  const modal = document.getElementById('createRequestModal');
  
  // Reset form
  document.getElementById('productSelect').value = '';
  document.getElementById('quantityInput').value = '1';
  document.getElementById('prioritySelect').value = '';
  document.getElementById('requiredDateTime').value = '';
  document.getElementById('requestReason').value = '';
  document.getElementById('productInfoDisplay').style.display = 'none';
  
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeCreateRequestModal() {
  const modal = document.getElementById('createRequestModal');
  modal.classList.remove('show');
  document.body.style.overflow = 'auto';
}

function submitRequest() {
  const productId = parseInt(document.getElementById('productSelect')?.value);
  const quantity = parseInt(document.getElementById('quantityInput')?.value);
  const priority = document.getElementById('prioritySelect')?.value;
  const requiredDateTime = document.getElementById('requiredDateTime')?.value;
  const reason = document.getElementById('requestReason')?.value.trim();
  
  // Validation
  if (!productId) {
    showToast('Please select a product', 'warning');
    return;
  }
  
  if (!quantity || quantity < 1) {
    showToast('Please enter a valid quantity', 'warning');
    return;
  }
  
  if (!priority) {
    showToast('Please select priority level', 'warning');
    return;
  }
  
  if (!requiredDateTime) {
    showToast('Please select required date & time', 'warning');
    return;
  }
  
  if (!reason) {
    showToast('Please provide a reason for this request', 'warning');
    return;
  }
  
  // Find product details
  const product = AVAILABLE_PRODUCTS.find(p => p.id === productId);
  if (!product) {
    showToast('Product not found', 'error');
    return;
  }
  
  // Format required date
  const reqDate = new Date(requiredDateTime);
  const requiredDateDisplay = reqDate.toLocaleString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
  
  // Create new request
  const newRequest = {
    id: allRequests.length + 1,
    requestId: `REQ-2026-${String(allRequests.length + 1).padStart(3, '0')}`,
    productId: product.id,
    productName: product.name,
    productCode: product.code,
    productImage: product.image,
    quantity: quantity,
    priority: priority,
    requiredDate: requiredDateTime,
    requiredDateDisplay: requiredDateDisplay,
    requestDate: new Date().toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }),
    status: 'Pending',
    reason: reason,
    adminResponse: null,
    scheduledDate: null
  };
  
  // Add to arrays
  allRequests.unshift(newRequest);
  filteredRequests = [...allRequests];
  
  // Update UI
  renderRequests();
  updateStats();
  closeCreateRequestModal();
  
  showToast(`Request ${newRequest.requestId} created successfully!`, 'success');
}

// ========================================
// VIEW REQUEST MODAL
// ========================================
function openViewRequestModal(requestId) {
  const request = allRequests.find(r => r.id === requestId);
  if (!request) return;
  
  selectedRequest = request;
  
  // Update modal content
  document.getElementById('viewRequestId').textContent = request.requestId;
  
  const statusBadge = document.getElementById('viewStatusBadge');
  statusBadge.textContent = request.status;
  statusBadge.className = `status-badge-large ${request.status.toLowerCase().replace(' ', '-')}`;
  
  document.getElementById('viewProductImage').src = request.productImage;
  document.getElementById('viewProductName').textContent = request.productName;
  document.getElementById('viewProductCode').textContent = `Code: ${request.productCode}`;
  
  document.getElementById('viewQuantity').textContent = `${request.quantity} units`;
  
  const priorityElem = document.getElementById('viewPriority');
  priorityElem.textContent = request.priority;
  priorityElem.className = `info-value priority-${request.priority.toLowerCase()}`;
  
  document.getElementById('viewRequiredDate').textContent = request.requiredDateDisplay;
  document.getElementById('viewRequestDate').textContent = request.requestDate;
  document.getElementById('viewReason').textContent = request.reason;
  
  // Admin Response
  const adminResponseGroup = document.getElementById('adminResponseGroup');
  if (request.adminResponse) {
    document.getElementById('viewAdminResponse').textContent = request.adminResponse;
    adminResponseGroup.style.display = 'block';
  } else {
    adminResponseGroup.style.display = 'none';
  }
  
  // Scheduled Date
  const scheduledDateGroup = document.getElementById('scheduledDateGroup');
  if (request.scheduledDate) {
    document.getElementById('viewScheduledDate').textContent = request.scheduledDate;
    scheduledDateGroup.style.display = 'block';
  } else {
    scheduledDateGroup.style.display = 'none';
  }
  
  const modal = document.getElementById('viewRequestModal');
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeViewRequestModal() {
  const modal = document.getElementById('viewRequestModal');
  modal.classList.remove('show');
  document.body.style.overflow = 'auto';
  selectedRequest = null;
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

// Close modals on outside click
document.addEventListener('click', function(e) {
  const createModal = document.getElementById('createRequestModal');
  const viewModal = document.getElementById('viewRequestModal');
  
  if (e.target === createModal) {
    closeCreateRequestModal();
  }
  
  if (e.target === viewModal) {
    closeViewRequestModal();
  }
});

// Close sidebar on outside click (mobile)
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
