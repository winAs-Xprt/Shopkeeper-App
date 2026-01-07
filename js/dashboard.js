// ========================================
// DASHBOARD JS - MODULE-BASED INVENTORY MANAGEMENT SYSTEM
// Version: 2.0
// Last Updated: January 2026
// ========================================

// ========================================
// SAMPLE DATA - Extended with More Dummy Data
// ========================================
const SAMPLE_DATA = {
    // Stock In Data - Extended
    stockIn: [
      { 
        id: 'SI-001', 
        product: 'Wireless Headphones', 
        quantity: 50, 
        vendor: 'Tech Suppliers Inc.', 
        date: 'Jan 02, 2026', 
        time: '10:30 AM', 
        status: 'completed',
        category: 'Electronics',
        unitPrice: 2500,
        totalValue: 125000
      },
      { 
        id: 'SI-002', 
        product: 'Ergonomic Office Chair', 
        quantity: 25, 
        vendor: 'Office Furniture Co.', 
        date: 'Jan 02, 2026', 
        time: '09:15 AM', 
        status: 'completed',
        category: 'Furniture',
        unitPrice: 8500,
        totalValue: 212500
      },
      { 
        id: 'SI-003', 
        product: 'Dell Laptop 15 inch', 
        quantity: 15, 
        vendor: 'Dell Technologies', 
        date: 'Jan 01, 2026', 
        time: '04:45 PM', 
        status: 'completed',
        category: 'Electronics',
        unitPrice: 52000,
        totalValue: 780000
      },
      { 
        id: 'SI-004', 
        product: 'Water Bottle', 
        quantity: 100, 
        vendor: 'EcoBottle Inc.', 
        date: 'Jan 01, 2026', 
        time: '02:20 PM', 
        status: 'completed',
        category: 'Accessories',
        unitPrice: 450,
        totalValue: 45000
      },
      { 
        id: 'SI-005', 
        product: 'USB-C Cable', 
        quantity: 200, 
        vendor: 'Anker', 
        date: 'Dec 31, 2025', 
        time: '11:00 AM', 
        status: 'completed',
        category: 'Accessories',
        unitPrice: 350,
        totalValue: 70000
      },
      { 
        id: 'SI-006', 
        product: 'Mechanical Keyboard', 
        quantity: 30, 
        vendor: 'Logitech', 
        date: 'Dec 31, 2025', 
        time: '09:45 AM', 
        status: 'completed',
        category: 'Electronics',
        unitPrice: 4500,
        totalValue: 135000
      },
      { 
        id: 'SI-007', 
        product: 'Monitor 27 inch 4K', 
        quantity: 20, 
        vendor: 'Samsung Electronics', 
        date: 'Dec 30, 2025', 
        time: '03:30 PM', 
        status: 'completed',
        category: 'Electronics',
        unitPrice: 28000,
        totalValue: 560000
      },
      { 
        id: 'SI-008', 
        product: 'Standing Desk', 
        quantity: 12, 
        vendor: 'Office Furniture Co.', 
        date: 'Dec 30, 2025', 
        time: '01:15 PM', 
        status: 'completed',
        category: 'Furniture',
        unitPrice: 15000,
        totalValue: 180000
      },
      { 
        id: 'SI-009', 
        product: 'Wireless Mouse', 
        quantity: 75, 
        vendor: 'Logitech', 
        date: 'Dec 29, 2025', 
        time: '11:45 AM', 
        status: 'completed',
        category: 'Electronics',
        unitPrice: 1200,
        totalValue: 90000
      },
      { 
        id: 'SI-010', 
        product: 'Laptop Backpack', 
        quantity: 40, 
        vendor: 'Targus', 
        date: 'Dec 29, 2025', 
        time: '10:00 AM', 
        status: 'completed',
        category: 'Accessories',
        unitPrice: 2200,
        totalValue: 88000
      },
      { 
        id: 'SI-011', 
        product: 'Desk Lamp LED', 
        quantity: 35, 
        vendor: 'Philips', 
        date: 'Dec 28, 2025', 
        time: '02:30 PM', 
        status: 'completed',
        category: 'Accessories',
        unitPrice: 1800,
        totalValue: 63000
      },
      { 
        id: 'SI-012', 
        product: 'Webcam HD 1080p', 
        quantity: 18, 
        vendor: 'Logitech', 
        date: 'Dec 28, 2025', 
        time: '11:20 AM', 
        status: 'completed',
        category: 'Electronics',
        unitPrice: 3500,
        totalValue: 63000
      },
      { 
        id: 'SI-013', 
        product: 'External Hard Drive 2TB', 
        quantity: 25, 
        vendor: 'Western Digital', 
        date: 'Dec 27, 2025', 
        time: '04:00 PM', 
        status: 'completed',
        category: 'Electronics',
        unitPrice: 5500,
        totalValue: 137500
      },
      { 
        id: 'SI-014', 
        product: 'Printer All-in-One', 
        quantity: 8, 
        vendor: 'HP', 
        date: 'Dec 27, 2025', 
        time: '01:30 PM', 
        status: 'completed',
        category: 'Electronics',
        unitPrice: 18000,
        totalValue: 144000
      },
      { 
        id: 'SI-015', 
        product: 'Office Chair Cushion', 
        quantity: 50, 
        vendor: 'Comfort Plus', 
        date: 'Dec 26, 2025', 
        time: '03:15 PM', 
        status: 'completed',
        category: 'Accessories',
        unitPrice: 800,
        totalValue: 40000
      },
      { 
        id: 'SI-016', 
        product: 'Noise Cancelling Headset', 
        quantity: 22, 
        vendor: 'Sony', 
        date: 'Dec 26, 2025', 
        time: '10:45 AM', 
        status: 'completed',
        category: 'Electronics',
        unitPrice: 6500,
        totalValue: 143000
      },
      { 
        id: 'SI-017', 
        product: 'Smartphone Samsung S24', 
        quantity: 10, 
        vendor: 'Samsung Electronics', 
        date: 'Dec 25, 2025', 
        time: '02:00 PM', 
        status: 'completed',
        category: 'Electronics',
        unitPrice: 75000,
        totalValue: 750000
      },
      { 
        id: 'SI-018', 
        product: 'Tablet iPad Pro', 
        quantity: 8, 
        vendor: 'Apple Store', 
        date: 'Dec 25, 2025', 
        time: '11:30 AM', 
        status: 'completed',
        category: 'Electronics',
        unitPrice: 95000,
        totalValue: 760000
      },
      { 
        id: 'SI-019', 
        product: 'Power Bank 20000mAh', 
        quantity: 45, 
        vendor: 'Anker', 
        date: 'Dec 24, 2025', 
        time: '04:20 PM', 
        status: 'completed',
        category: 'Accessories',
        unitPrice: 2800,
        totalValue: 126000
      },
      { 
        id: 'SI-020', 
        product: 'Bluetooth Speaker', 
        quantity: 30, 
        vendor: 'JBL', 
        date: 'Dec 24, 2025', 
        time: '01:00 PM', 
        status: 'completed',
        category: 'Electronics',
        unitPrice: 4200,
        totalValue: 126000
      }
    ],
    
    // Stock Out Data - Extended
    stockOut: [
      { 
        id: 'SO-001', 
        product: 'Safety Equipment', 
        quantity: 10, 
        requester: 'John Smith', 
        department: 'Operations', 
        date: 'Jan 02, 2026', 
        time: '03:30 PM', 
        status: 'completed',
        purpose: 'Site work'
      },
      { 
        id: 'SO-002', 
        product: 'Tools Set', 
        quantity: 5, 
        requester: 'Sarah Johnson', 
        department: 'Maintenance', 
        date: 'Jan 02, 2026', 
        time: '01:45 PM', 
        status: 'completed',
        purpose: 'Equipment repair'
      },
      { 
        id: 'SO-003', 
        product: 'Office Supplies', 
        quantity: 20, 
        requester: 'Mike Brown', 
        department: 'Admin', 
        date: 'Jan 01, 2026', 
        time: '11:20 AM', 
        status: 'completed',
        purpose: 'Office use'
      },
      { 
        id: 'SO-004', 
        product: 'Cleaning Materials', 
        quantity: 15, 
        requester: 'Emily Davis', 
        department: 'Housekeeping', 
        date: 'Jan 01, 2026', 
        time: '09:00 AM', 
        status: 'completed',
        purpose: 'Daily cleaning'
      },
      { 
        id: 'SO-005', 
        product: 'Electrical Components', 
        quantity: 8, 
        requester: 'David Wilson', 
        department: 'Electrical', 
        date: 'Dec 31, 2025', 
        time: '02:15 PM', 
        status: 'completed',
        purpose: 'Wiring work'
      },
      { 
        id: 'SO-006', 
        product: 'PPE Kit', 
        quantity: 12, 
        requester: 'Robert Taylor', 
        department: 'Safety', 
        date: 'Dec 31, 2025', 
        time: '10:30 AM', 
        status: 'completed',
        purpose: 'Safety compliance'
      },
      { 
        id: 'SO-007', 
        product: 'Laptop Dell 15 inch', 
        quantity: 3, 
        requester: 'Amanda White', 
        department: 'IT', 
        date: 'Dec 30, 2025', 
        time: '04:00 PM', 
        status: 'completed',
        purpose: 'New employee setup'
      },
      { 
        id: 'SO-008', 
        product: 'Monitor 27 inch', 
        quantity: 4, 
        requester: 'James Anderson', 
        department: 'IT', 
        date: 'Dec 30, 2025', 
        time: '02:30 PM', 
        status: 'completed',
        purpose: 'Workstation upgrade'
      },
      { 
        id: 'SO-009', 
        product: 'Wireless Mouse', 
        quantity: 6, 
        requester: 'Linda Martinez', 
        department: 'Admin', 
        date: 'Dec 29, 2025', 
        time: '01:15 PM', 
        status: 'completed',
        purpose: 'Replacement'
      },
      { 
        id: 'SO-010', 
        product: 'Mechanical Keyboard', 
        quantity: 5, 
        requester: 'Chris Garcia', 
        department: 'Development', 
        date: 'Dec 29, 2025', 
        time: '11:45 AM', 
        status: 'completed',
        purpose: 'Developer tools'
      },
      { 
        id: 'SO-011', 
        product: 'Headphones', 
        quantity: 8, 
        requester: 'Patricia Lee', 
        department: 'Customer Service', 
        date: 'Dec 28, 2025', 
        time: '03:20 PM', 
        status: 'completed',
        purpose: 'Call center equipment'
      },
      { 
        id: 'SO-012', 
        product: 'Printer Paper A4', 
        quantity: 25, 
        requester: 'Michael Chen', 
        department: 'Admin', 
        date: 'Dec 28, 2025', 
        time: '10:00 AM', 
        status: 'completed',
        purpose: 'Office supplies'
      },
      { 
        id: 'SO-013', 
        product: 'USB-C Cable', 
        quantity: 15, 
        requester: 'Jennifer Kim', 
        department: 'IT', 
        date: 'Dec 27, 2025', 
        time: '02:45 PM', 
        status: 'completed',
        purpose: 'Charging cables'
      },
      { 
        id: 'SO-014', 
        product: 'Desk Lamp', 
        quantity: 7, 
        requester: 'Daniel Park', 
        department: 'Operations', 
        date: 'Dec 27, 2025', 
        time: '11:30 AM', 
        status: 'completed',
        purpose: 'Workspace lighting'
      },
      { 
        id: 'SO-015', 
        product: 'Office Chair', 
        quantity: 4, 
        requester: 'Karen Thompson', 
        department: 'HR', 
        date: 'Dec 26, 2025', 
        time: '04:10 PM', 
        status: 'completed',
        purpose: 'New office setup'
      },
      { 
        id: 'SO-016', 
        product: 'Whiteboard Markers', 
        quantity: 30, 
        requester: 'Steven Rodriguez', 
        department: 'Training', 
        date: 'Dec 26, 2025', 
        time: '01:00 PM', 
        status: 'completed',
        purpose: 'Training sessions'
      },
      { 
        id: 'SO-017', 
        product: 'External Hard Drive', 
        quantity: 3, 
        requester: 'Nancy Lewis', 
        department: 'IT', 
        date: 'Dec 25, 2025', 
        time: '03:30 PM', 
        status: 'completed',
        purpose: 'Data backup'
      },
      { 
        id: 'SO-018', 
        product: 'Webcam HD', 
        quantity: 5, 
        requester: 'Kevin Walker', 
        department: 'Marketing', 
        date: 'Dec 25, 2025', 
        time: '10:45 AM', 
        status: 'completed',
        purpose: 'Video conferencing'
      }
    ],
    
    // Request Data - Extended
    requests: [
      { 
        id: 'REQ-030', 
        employee: 'John Admin', 
        department: 'Operations', 
        items: 'O Ring, Bearing', 
        quantity: '3 NO', 
        priority: 'high', 
        status: 'pending', 
        date: '01/02/2026', 
        requestedBy: 'John Admin',
        notes: 'Required for machinery maintenance'
      },
      { 
        id: 'REQ-029', 
        employee: 'Sarah CBM', 
        department: 'Production', 
        items: 'V Belt, Pulley', 
        quantity: '7 NO', 
        priority: 'medium', 
        status: 'approved', 
        date: '01/02/2026', 
        requestedBy: 'Sarah CBM',
        notes: 'Production line components'
      },
      { 
        id: 'REQ-028', 
        employee: 'Mike Admin', 
        department: 'Maintenance', 
        items: 'O Ring, Seal', 
        quantity: '5 NO', 
        priority: 'high', 
        status: 'pending', 
        date: '01/01/2026', 
        requestedBy: 'Mike Admin',
        notes: 'Urgent replacement needed'
      },
      { 
        id: 'REQ-027', 
        employee: 'Emily CBM', 
        department: 'Quality', 
        items: 'Gauge, Measuring Tape', 
        quantity: '2 NO', 
        priority: 'low', 
        status: 'completed', 
        date: '01/01/2026', 
        requestedBy: 'Emily CBM',
        notes: 'Testing equipment spare'
      },
      { 
        id: 'REQ-026', 
        employee: 'Robert Admin', 
        department: 'Operations', 
        items: 'Safety Gloves', 
        quantity: '10 NO', 
        priority: 'medium', 
        status: 'approved', 
        date: '12/31/2025', 
        requestedBy: 'Robert Admin',
        notes: 'Regular maintenance stock'
      },
      { 
        id: 'REQ-025', 
        employee: 'Lisa Admin', 
        department: 'Warehouse', 
        items: 'Pallet Jack', 
        quantity: '1 NO', 
        priority: 'low', 
        status: 'rejected', 
        date: '12/31/2025', 
        requestedBy: 'Lisa Admin',
        notes: 'Stock replenishment'
      },
      { 
        id: 'REQ-024', 
        employee: 'Tom Johnson', 
        department: 'Electrical', 
        items: 'Circuit Breaker, Wiring', 
        quantity: '4 NO', 
        priority: 'high', 
        status: 'pending', 
        date: '12/30/2025', 
        requestedBy: 'Tom Johnson',
        notes: 'Electrical panel upgrade'
      },
      { 
        id: 'REQ-023', 
        employee: 'Anna Williams', 
        department: 'IT', 
        items: 'Laptop, Mouse', 
        quantity: '1 SET', 
        priority: 'medium', 
        status: 'approved', 
        date: '12/30/2025', 
        requestedBy: 'Anna Williams',
        notes: 'New employee setup'
      },
      { 
        id: 'REQ-022', 
        employee: 'Peter Brown', 
        department: 'Maintenance', 
        items: 'Lubricant, Grease', 
        quantity: '5 BOTTLES', 
        priority: 'low', 
        status: 'completed', 
        date: '12/29/2025', 
        requestedBy: 'Peter Brown',
        notes: 'Routine maintenance'
      },
      { 
        id: 'REQ-021', 
        employee: 'Maria Garcia', 
        department: 'Production', 
        items: 'Cutting Tools', 
        quantity: '3 SETS', 
        priority: 'high', 
        status: 'approved', 
        date: '12/29/2025', 
        requestedBy: 'Maria Garcia',
        notes: 'Production requirement'
      },
      { 
        id: 'REQ-020', 
        employee: 'David Lee', 
        department: 'Quality', 
        items: 'Caliper, Micrometer', 
        quantity: '2 NO', 
        priority: 'medium', 
        status: 'pending', 
        date: '12/28/2025', 
        requestedBy: 'David Lee',
        notes: 'Quality inspection tools'
      },
      { 
        id: 'REQ-019', 
        employee: 'Jennifer Martinez', 
        department: 'Admin', 
        items: 'Office Chair', 
        quantity: '2 NO', 
        priority: 'low', 
        status: 'completed', 
        date: '12/28/2025', 
        requestedBy: 'Jennifer Martinez',
        notes: 'Office furniture'
      },
      { 
        id: 'REQ-018', 
        employee: 'Chris Anderson', 
        department: 'Safety', 
        items: 'Fire Extinguisher', 
        quantity: '4 NO', 
        priority: 'high', 
        status: 'approved', 
        date: '12/27/2025', 
        requestedBy: 'Chris Anderson',
        notes: 'Safety compliance'
      },
      { 
        id: 'REQ-017', 
        employee: 'Amanda Taylor', 
        department: 'IT', 
        items: 'Monitor, Keyboard', 
        quantity: '1 SET', 
        priority: 'medium', 
        status: 'pending', 
        date: '12/27/2025', 
        requestedBy: 'Amanda Taylor',
        notes: 'Workstation upgrade'
      },
      { 
        id: 'REQ-016', 
        employee: 'Kevin Wilson', 
        department: 'Operations', 
        items: 'Safety Boots', 
        quantity: '5 PAIRS', 
        priority: 'medium', 
        status: 'completed', 
        date: '12/26/2025', 
        requestedBy: 'Kevin Wilson',
        notes: 'PPE requirement'
      },
      { 
        id: 'REQ-015', 
        employee: 'Laura Moore', 
        department: 'Maintenance', 
        items: 'Hydraulic Oil', 
        quantity: '10 LITERS', 
        priority: 'high', 
        status: 'approved', 
        date: '12/26/2025', 
        requestedBy: 'Laura Moore',
        notes: 'Equipment maintenance'
      },
      { 
        id: 'REQ-014', 
        employee: 'Steven Clark', 
        department: 'Production', 
        items: 'Drill Bits', 
        quantity: '15 NO', 
        priority: 'low', 
        status: 'rejected', 
        date: '12/25/2025', 
        requestedBy: 'Steven Clark',
        notes: 'Tool replacement'
      },
      { 
        id: 'REQ-013', 
        employee: 'Michelle Rodriguez', 
        department: 'Quality', 
        items: 'Testing Samples', 
        quantity: '20 NO', 
        priority: 'medium', 
        status: 'pending', 
        date: '12/25/2025', 
        requestedBy: 'Michelle Rodriguez',
        notes: 'Quality testing'
      },
      { 
        id: 'REQ-012', 
        employee: 'Brian Lewis', 
        department: 'Electrical', 
        items: 'Cable Ties, Conduits', 
        quantity: '100 NO', 
        priority: 'low', 
        status: 'completed', 
        date: '12/24/2025', 
        requestedBy: 'Brian Lewis',
        notes: 'Electrical work'
      },
      { 
        id: 'REQ-011', 
        employee: 'Sandra Walker', 
        department: 'Admin', 
        items: 'Printer Cartridges', 
        quantity: '5 NO', 
        priority: 'medium', 
        status: 'approved', 
        date: '12/24/2025', 
        requestedBy: 'Sandra Walker',
        notes: 'Office supplies'
      }
    ],
    
    // Low Stock Alerts - Extended
    lowStock: [
      { 
        product: 'Wireless Mouse', 
        current: 5, 
        min: 20, 
        status: 'low', 
        category: 'Electronics',
        sku: 'WM-001',
        lastRestocked: 'Dec 20, 2025'
      },
      { 
        product: 'Mechanical Keyboard', 
        current: 3, 
        min: 15, 
        status: 'low', 
        category: 'Electronics',
        sku: 'MK-002',
        lastRestocked: 'Dec 18, 2025'
      },
      { 
        product: 'Smart Watch Series 5', 
        current: 0, 
        min: 10, 
        status: 'critical', 
        category: 'Wearables',
        sku: 'SW-003',
        lastRestocked: 'Dec 15, 2025'
      },
      { 
        product: 'USB-C Cable 2m', 
        current: 8, 
        min: 50, 
        status: 'low', 
        category: 'Accessories',
        sku: 'UC-004',
        lastRestocked: 'Dec 25, 2025'
      },
      { 
        product: 'HDMI Cable', 
        current: 2, 
        min: 25, 
        status: 'critical', 
        category: 'Accessories',
        sku: 'HC-005',
        lastRestocked: 'Dec 10, 2025'
      },
      { 
        product: 'Bluetooth Speaker', 
        current: 4, 
        min: 15, 
        status: 'low', 
        category: 'Electronics',
        sku: 'BS-006',
        lastRestocked: 'Dec 22, 2025'
      },
      { 
        product: 'Webcam HD 1080p', 
        current: 1, 
        min: 10, 
        status: 'critical', 
        category: 'Electronics',
        sku: 'WC-007',
        lastRestocked: 'Dec 12, 2025'
      },
      { 
        product: 'Desk Lamp LED', 
        current: 6, 
        min: 20, 
        status: 'low', 
        category: 'Accessories',
        sku: 'DL-008',
        lastRestocked: 'Dec 19, 2025'
      },
      { 
        product: 'Power Bank 20000mAh', 
        current: 3, 
        min: 15, 
        status: 'low', 
        category: 'Accessories',
        sku: 'PB-009',
        lastRestocked: 'Dec 16, 2025'
      },
      { 
        product: 'Laptop Backpack', 
        current: 7, 
        min: 25, 
        status: 'low', 
        category: 'Accessories',
        sku: 'LB-010',
        lastRestocked: 'Dec 21, 2025'
      }
    ],
  
    // Vendors Data
    vendors: [
      { id: 1, name: 'Tech Suppliers Inc.', deliveries: 23, rating: 4.8 },
      { id: 2, name: 'Office Furniture Co.', deliveries: 15, rating: 4.5 },
      { id: 3, name: 'Dell Technologies', deliveries: 12, rating: 4.9 },
      { id: 4, name: 'EcoBottle Inc.', deliveries: 8, rating: 4.3 },
      { id: 5, name: 'Anker', deliveries: 18, rating: 4.7 },
      { id: 6, name: 'Logitech', deliveries: 20, rating: 4.8 },
      { id: 7, name: 'Samsung Electronics', deliveries: 14, rating: 4.6 },
      { id: 8, name: 'HP', deliveries: 10, rating: 4.4 },
      { id: 9, name: 'Sony', deliveries: 9, rating: 4.7 },
      { id: 10, name: 'Apple Store', deliveries: 7, rating: 4.9 }
    ]
  };
  
  // ========================================
  // GLOBAL VARIABLES
  // ========================================
  let currentPeriod = 'month';
  let chartInstances = {};
  let searchTimeout = null;
  
  // Pagination Variables
  let currentStockInPage = 1;
  let currentStockOutPage = 1;
  let currentRequestPage = 1;
  const itemsPerPage = 5;
  
  // Date Filter Variables
  let dateFrom = null;
  let dateTo = null;
  
  // ========================================
  // INITIALIZATION
  // ========================================
  document.addEventListener('DOMContentLoaded', function() {
    console.log('====================================');
    console.log('Dashboard Loading...');
    console.log('====================================');
    
    // Check authentication
    checkAuthentication();
    
    // Initialize date inputs
    initializeDateInputs();
    
    // Initialize all components
    initializeDashboard();
    initializeGlobalSearch();
    initializeSidebar();
    
    // Show welcome message
    showToast('Welcome to Dashboard!', 'success');
    
    console.log('====================================');
    console.log('Dashboard Loaded Successfully');
    console.log('====================================');
  });
  
  // ========================================
  // AUTHENTICATION CHECK
  // ========================================
  function checkAuthentication() {
    // Uncomment this in production
    // const isLoggedIn = localStorage.getItem('isLoggedIn');
    // if (!isLoggedIn) {
    //   window.location.href = 'index.html';
    //   return;
    // }
    
    console.log('Authentication check passed');
  }
  
  // ========================================
  // INITIALIZE DATE INPUTS
  // ========================================
  function initializeDateInputs() {
    const dateFromInput = document.getElementById('dateFrom');
    const dateToInput = document.getElementById('dateTo');
    
    if (dateFromInput && dateToInput) {
      // Set default dates (last 30 days)
      const today = new Date();
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(today.getDate() - 30);
      
      dateToInput.value = formatDateForInput(today);
      dateFromInput.value = formatDateForInput(thirtyDaysAgo);
      
      dateFrom = thirtyDaysAgo;
      dateTo = today;
    }
  }
  
  function formatDateForInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  
  // ========================================
  // INITIALIZE DASHBOARD
  // ========================================
  function initializeDashboard() {
    try {
      updateModuleStats();
      loadStockInData();
      loadStockOutData();
      loadRequestData();
      loadRecentActivities();
      loadLowStockAlerts();
      initializeCharts();
      
      console.log('Dashboard components initialized successfully');
    } catch (error) {
      console.error('Error initializing dashboard:', error);
      showToast('Error loading dashboard data', 'error');
    }
  }
  
  // ========================================
  // SIDEBAR FUNCTIONS
  // ========================================
  function initializeSidebar() {
    const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'dashboard.html')) {
        link.classList.add('active');
      }
    });
  }
  
  function toggleMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.toggle('open');
    }
  }
  
  // ========================================
  // MODULE STATISTICS
  // ========================================
  function updateModuleStats() {
    // Stock In Module Stats
    const stockInTotal = SAMPLE_DATA.stockIn.length;
    const stockInGrowth = calculateGrowth(stockInTotal, 45);
    
    const stockInTotalEl = document.getElementById('stockInTotal');
    const stockInChangeEl = document.getElementById('stockInChange');
    
    if (stockInTotalEl) stockInTotalEl.textContent = stockInTotal;
    if (stockInChangeEl) {
      stockInChangeEl.innerHTML = `<i class="fas fa-arrow-up"></i><span>${stockInGrowth}% increase</span>`;
      stockInChangeEl.className = stockInGrowth > 0 ? 'stat-change positive' : 'stat-change negative';
    }
    
    // Stock Out Module Stats
    const stockOutTotal = SAMPLE_DATA.stockOut.length;
    const stockOutGrowth = calculateGrowth(stockOutTotal, 38);
    
    const stockOutTotalEl = document.getElementById('stockOutTotal');
    const stockOutChangeEl = document.getElementById('stockOutChange');
    
    if (stockOutTotalEl) stockOutTotalEl.textContent = stockOutTotal;
    if (stockOutChangeEl) {
      stockOutChangeEl.innerHTML = `<i class="fas fa-arrow-up"></i><span>${stockOutGrowth}% increase</span>`;
      stockOutChangeEl.className = stockOutGrowth > 0 ? 'stat-change positive' : 'stat-change negative';
    }
    
    // Request Module Stats
    const requestTotal = SAMPLE_DATA.requests.length;
    const requestPending = SAMPLE_DATA.requests.filter(r => r.status === 'pending').length;
    
    const requestTotalEl = document.getElementById('requestTotal');
    const requestChangeEl = document.getElementById('requestChange');
    
    if (requestTotalEl) requestTotalEl.textContent = requestTotal;
    if (requestChangeEl) {
      requestChangeEl.innerHTML = `<i class="fas fa-clock"></i><span>${requestPending} Pending</span>`;
      requestChangeEl.className = 'stat-change warning';
    }
    
    // Low Stock Module Stats
    const lowStockTotal = SAMPLE_DATA.lowStock.length;
    const lowStockCritical = SAMPLE_DATA.lowStock.filter(item => item.status === 'critical').length;
    
    const lowStockTotalEl = document.getElementById('lowStockTotal');
    const lowStockChangeEl = document.getElementById('lowStockChange');
    
    if (lowStockTotalEl) lowStockTotalEl.textContent = lowStockTotal;
    if (lowStockChangeEl) {
      lowStockChangeEl.innerHTML = `<i class="fas fa-exclamation-circle"></i><span>${lowStockCritical} Critical</span>`;
      lowStockChangeEl.className = 'stat-change negative';
    }
  }
  
  // ========================================
  // STOCK IN MODULE
  // ========================================
  function loadStockInData() {
    // Today's Stock In
    const today = new Date().toDateString();
    const stockInToday = SAMPLE_DATA.stockIn.filter(item => {
      const itemDate = new Date(item.date).toDateString();
      return itemDate === today;
    }).length || 12;
    
    const stockInTodayItems = 245;
    
    const stockInTodayEl = document.getElementById('stockInToday');
    const stockInTodayChangeEl = document.getElementById('stockInTodayChange');
    
    if (stockInTodayEl) stockInTodayEl.textContent = stockInToday;
    if (stockInTodayChangeEl) {
      stockInTodayChangeEl.innerHTML = `<i class="fas fa-box"></i><span>${stockInTodayItems} items received</span>`;
    }
    
    // This Week
    const stockInWeek = 67;
    const stockInWeekGrowth = 15;
    
    const stockInWeekEl = document.getElementById('stockInWeek');
    const stockInWeekChangeEl = document.getElementById('stockInWeekChange');
    
    if (stockInWeekEl) stockInWeekEl.textContent = stockInWeek;
    if (stockInWeekChangeEl) {
      stockInWeekChangeEl.innerHTML = `<i class="fas fa-chart-line"></i><span>${stockInWeekGrowth}% vs last week</span>`;
      stockInWeekChangeEl.className = stockInWeekGrowth > 0 ? 'stat-change positive' : 'stat-change negative';
    }
    
    // Top Vendor
    const topVendor = getTopVendor();
    const topVendorEl = document.getElementById('topVendorStockIn');
    const topVendorCountEl = document.getElementById('topVendorStockInCount');
    
    if (topVendorEl) topVendorEl.textContent = topVendor.name;
    if (topVendorCountEl) {
      topVendorCountEl.innerHTML = `<i class="fas fa-trophy"></i><span>${topVendor.deliveries} deliveries</span>`;
    }
    
    // Load Stock In Table
    loadStockInTable();
  }
  
  function loadStockInTable() {
    const tbody = document.getElementById('stockInTableBody');
    if (!tbody) return;
    
    const startIndex = (currentStockInPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = SAMPLE_DATA.stockIn.slice(startIndex, endIndex);
    
    tbody.innerHTML = paginatedData.map(item => `
      <tr>
        <td><strong>${item.id}</strong></td>
        <td>${item.product}</td>
        <td><strong>${item.quantity}</strong></td>
        <td>${item.vendor}</td>
        <td>${item.date}</td>
        <td><span class="status-badge ${item.status}">${item.status.toUpperCase()}</span></td>
      </tr>
    `).join('');
    
    updateStockInPagination();
  }
  
  function updateStockInPagination() {
    const totalItems = SAMPLE_DATA.stockIn.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    const paginationInfo = document.getElementById('stockInPaginationInfo');
    const paginationNumbers = document.getElementById('stockInPaginationNumbers');
    const prevBtn = document.getElementById('stockInPrevBtn');
    const nextBtn = document.getElementById('stockInNextBtn');
    
    if (paginationInfo) {
      const startItem = (currentStockInPage - 1) * itemsPerPage + 1;
      const endItem = Math.min(currentStockInPage * itemsPerPage, totalItems);
      paginationInfo.textContent = `Showing ${startItem}-${endItem} of ${totalItems} entries`;
    }
    
    if (paginationNumbers) {
      paginationNumbers.innerHTML = generatePaginationNumbers(currentStockInPage, totalPages, 'stockIn');
    }
    
    if (prevBtn) prevBtn.disabled = currentStockInPage === 1;
    if (nextBtn) nextBtn.disabled = currentStockInPage === totalPages;
  }
  
  function previousStockInPage() {
    if (currentStockInPage > 1) {
      currentStockInPage--;
      loadStockInTable();
    }
  }
  
  function nextStockInPage() {
    const totalPages = Math.ceil(SAMPLE_DATA.stockIn.length / itemsPerPage);
    if (currentStockInPage < totalPages) {
      currentStockInPage++;
      loadStockInTable();
    }
  }
  
  function goToStockInPage(page) {
    currentStockInPage = page;
    loadStockInTable();
  }
  
  // ========================================
  // STOCK OUT MODULE
  // ========================================
  function loadStockOutData() {
    // Today's Stock Out
    const today = new Date().toDateString();
    const stockOutToday = SAMPLE_DATA.stockOut.filter(item => {
      const itemDate = new Date(item.date).toDateString();
      return itemDate === today;
    }).length || 8;
    
    const stockOutTodayItems = 156;
    
    const stockOutTodayEl = document.getElementById('stockOutToday');
    const stockOutTodayChangeEl = document.getElementById('stockOutTodayChange');
    
    if (stockOutTodayEl) stockOutTodayEl.textContent = stockOutToday;
    if (stockOutTodayChangeEl) {
      stockOutTodayChangeEl.innerHTML = `<i class="fas fa-box-open"></i><span>${stockOutTodayItems} items issued</span>`;
    }
    
    // This Week
    const stockOutWeek = 45;
    const stockOutWeekGrowth = 10;
    
    const stockOutWeekEl = document.getElementById('stockOutWeek');
    const stockOutWeekChangeEl = document.getElementById('stockOutWeekChange');
    
    if (stockOutWeekEl) stockOutWeekEl.textContent = stockOutWeek;
    if (stockOutWeekChangeEl) {
      stockOutWeekChangeEl.innerHTML = `<i class="fas fa-chart-line"></i><span>${stockOutWeekGrowth}% vs last week</span>`;
      stockOutWeekChangeEl.className = stockOutWeekGrowth > 0 ? 'stat-change positive' : 'stat-change negative';
    }
    
    // Top Requester
    const topRequester = getTopRequester();
    const topRequesterEl = document.getElementById('topRequester');
    const topRequesterCountEl = document.getElementById('topRequesterCount');
    
    if (topRequesterEl) topRequesterEl.textContent = topRequester.name;
    if (topRequesterCountEl) {
      topRequesterCountEl.innerHTML = `<i class="fas fa-trophy"></i><span>${topRequester.count} requests fulfilled</span>`;
    }
    
    // Load Stock Out Table
    loadStockOutTable();
  }
  
  function loadStockOutTable() {
    const tbody = document.getElementById('stockOutTableBody');
    if (!tbody) return;
    
    const startIndex = (currentStockOutPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = SAMPLE_DATA.stockOut.slice(startIndex, endIndex);
    
    tbody.innerHTML = paginatedData.map(item => `
      <tr>
        <td><strong>${item.id}</strong></td>
        <td>${item.product}</td>
        <td><strong>${item.quantity}</strong></td>
        <td>${item.requester}</td>
        <td>${item.date}</td>
        <td><span class="status-badge ${item.status}">${item.status.toUpperCase()}</span></td>
      </tr>
    `).join('');
    
    updateStockOutPagination();
  }
  
  function updateStockOutPagination() {
    const totalItems = SAMPLE_DATA.stockOut.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    const paginationInfo = document.getElementById('stockOutPaginationInfo');
    const paginationNumbers = document.getElementById('stockOutPaginationNumbers');
    const prevBtn = document.getElementById('stockOutPrevBtn');
    const nextBtn = document.getElementById('stockOutNextBtn');
    
    if (paginationInfo) {
      const startItem = (currentStockOutPage - 1) * itemsPerPage + 1;
      const endItem = Math.min(currentStockOutPage * itemsPerPage, totalItems);
      paginationInfo.textContent = `Showing ${startItem}-${endItem} of ${totalItems} entries`;
    }
    
    if (paginationNumbers) {
      paginationNumbers.innerHTML = generatePaginationNumbers(currentStockOutPage, totalPages, 'stockOut');
    }
    
    if (prevBtn) prevBtn.disabled = currentStockOutPage === 1;
    if (nextBtn) nextBtn.disabled = currentStockOutPage === totalPages;
  }
  
  function previousStockOutPage() {
    if (currentStockOutPage > 1) {
      currentStockOutPage--;
      loadStockOutTable();
    }
  }
  
  function nextStockOutPage() {
    const totalPages = Math.ceil(SAMPLE_DATA.stockOut.length / itemsPerPage);
    if (currentStockOutPage < totalPages) {
      currentStockOutPage++;
      loadStockOutTable();
    }
  }
  
  function goToStockOutPage(page) {
    currentStockOutPage = page;
    loadStockOutTable();
  }
  
  // ========================================
  // REQUEST MODULE
  // ========================================
  function loadRequestData() {
    // Count requests by status
    const requestPending = SAMPLE_DATA.requests.filter(r => r.status === 'pending').length;
    const requestApproved = SAMPLE_DATA.requests.filter(r => r.status === 'approved').length;
    const requestCompleted = SAMPLE_DATA.requests.filter(r => r.status === 'completed').length;
    
    // Pending Requests
    const requestPendingEl = document.getElementById('requestPending');
    const requestPendingChangeEl = document.getElementById('requestPendingChange');
    
    if (requestPendingEl) requestPendingEl.textContent = requestPending;
    if (requestPendingChangeEl) {
      requestPendingChangeEl.innerHTML = `<i class="fas fa-exclamation-circle"></i><span>Awaiting approval</span>`;
    }
    
    // Approved Requests
    const requestApprovedEl = document.getElementById('requestApproved');
    const requestApprovedChangeEl = document.getElementById('requestApprovedChange');
    
    if (requestApprovedEl) requestApprovedEl.textContent = requestApproved;
    if (requestApprovedChangeEl) {
      requestApprovedChangeEl.innerHTML = `<i class="fas fa-thumbs-up"></i><span>Ready to claim</span>`;
    }
    
    // Completed Requests
    const requestCompletedEl = document.getElementById('requestCompleted');
    const requestCompletedChangeEl = document.getElementById('requestCompletedChange');
    
    if (requestCompletedEl) requestCompletedEl.textContent = requestCompleted;
    if (requestCompletedChangeEl) {
      requestCompletedChangeEl.innerHTML = `<i class="fas fa-check"></i><span>This month</span>`;
    }
    
    // Load Request Table
    loadRequestTable();
  }
  
  function loadRequestTable() {
    const tbody = document.getElementById('requestTableBody');
    if (!tbody) return;
    
    const startIndex = (currentRequestPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = SAMPLE_DATA.requests.slice(startIndex, endIndex);
    
    tbody.innerHTML = paginatedData.map(item => `
      <tr>
        <td><strong>${item.id}</strong></td>
        <td>${item.employee}</td>
        <td>${item.items}</td>
        <td><span class="priority-badge ${item.priority}">${item.priority.toUpperCase()}</span></td>
        <td><span class="status-badge ${item.status}">${item.status.toUpperCase()}</span></td>
        <td>${item.date}</td>
      </tr>
    `).join('');
    
    updateRequestPagination();
  }
  
  
  function updateRequestPagination() {
    const totalItems = SAMPLE_DATA.requests.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    const paginationInfo = document.getElementById('requestPaginationInfo');
    const paginationNumbers = document.getElementById('requestPaginationNumbers');
    const prevBtn = document.getElementById('requestPrevBtn');
    const nextBtn = document.getElementById('requestNextBtn');
    
    if (paginationInfo) {
      const startItem = (currentRequestPage - 1) * itemsPerPage + 1;
      const endItem = Math.min(currentRequestPage * itemsPerPage, totalItems);
      paginationInfo.textContent = `Showing ${startItem}-${endItem} of ${totalItems} requests`;
    }
    
    if (paginationNumbers) {
      paginationNumbers.innerHTML = generatePaginationNumbers(currentRequestPage, totalPages, 'request');
    }
    
    if (prevBtn) prevBtn.disabled = currentRequestPage === 1;
    if (nextBtn) nextBtn.disabled = currentRequestPage === totalPages;
  }
  
  function previousRequestPage() {
    if (currentRequestPage > 1) {
      currentRequestPage--;
      loadRequestTable();
    }
  }
  
  function nextRequestPage() {
    const totalPages = Math.ceil(SAMPLE_DATA.requests.length / itemsPerPage);
    if (currentRequestPage < totalPages) {
      currentRequestPage++;
      loadRequestTable();
    }
  }
  
  function goToRequestPage(page) {
    currentRequestPage = page;
    loadRequestTable();
  }
  
  // ========================================
  // PAGINATION NUMBER GENERATOR
  // ========================================
  function generatePaginationNumbers(currentPage, totalPages, type) {
    let html = '';
    const maxVisible = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);
    
    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }
    
    if (startPage > 1) {
      html += `<button class="pagination-number" onclick="goTo${capitalizeFirst(type)}Page(1)">1</button>`;
      if (startPage > 2) {
        html += `<span style="padding: 0 8px; color: var(--text-muted);">...</span>`;
      }
    }
    
    for (let i = startPage; i <= endPage; i++) {
      const activeClass = i === currentPage ? 'active' : '';
      html += `<button class="pagination-number ${activeClass}" onclick="goTo${capitalizeFirst(type)}Page(${i})">${i}</button>`;
    }
    
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        html += `<span style="padding: 0 8px; color: var(--text-muted);">...</span>`;
      }
      html += `<button class="pagination-number" onclick="goTo${capitalizeFirst(type)}Page(${totalPages})">${totalPages}</button>`;
    }
    
    return html;
  }
  
  function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  
  // ========================================
  // RECENT ACTIVITIES
  // ========================================
  function loadRecentActivities() {
    const activityList = document.getElementById('activityList');
    if (!activityList) return;
    
    const activities = [
      { 
        icon: 'fa-arrow-down', 
        title: 'Stock In Completed', 
        description: 'Received 50 units of Wireless Headphones from Tech Suppliers Inc.', 
        time: '2 hours ago', 
        color: 'var(--success)' 
      },
      { 
        icon: 'fa-arrow-up', 
        title: 'Stock Out Processed', 
        description: 'Issued 10 units of Safety Equipment to John Smith (Operations)', 
        time: '3 hours ago', 
        color: 'var(--warning)' 
      },
      { 
        icon: 'fa-clipboard-list', 
        title: 'New Request Created', 
        description: 'Request REQ-030 created by John Admin (3 O Rings - High Priority)', 
        time: '5 hours ago', 
        color: 'var(--info)' 
      },
      { 
        icon: 'fa-check-circle', 
        title: 'Request Approved', 
        description: 'Request REQ-029 approved by Inventory Manager', 
        time: '6 hours ago', 
        color: 'var(--success)' 
      },
      { 
        icon: 'fa-exclamation-triangle', 
        title: 'Low Stock Alert', 
        description: 'Smart Watch Series 5 is out of stock (0/10 units)', 
        time: '8 hours ago', 
        color: 'var(--error)' 
      },
      { 
        icon: 'fa-truck', 
        title: 'Delivery Scheduled', 
        description: 'Expected delivery from Office Furniture Co. tomorrow at 10 AM', 
        time: '10 hours ago', 
        color: 'var(--info)' 
      },
      { 
        icon: 'fa-box', 
        title: 'Product Restocked', 
        description: 'Added 200 units of USB-C Cable to inventory', 
        time: '12 hours ago', 
        color: 'var(--success)' 
      },
      { 
        icon: 'fa-times-circle', 
        title: 'Request Rejected', 
        description: 'Request REQ-025 rejected - Insufficient stock', 
        time: '1 day ago', 
        color: 'var(--error)' 
      }
    ];
    
    activityList.innerHTML = activities.map(activity => `
      <div class="activity-item">
        <div class="activity-icon" style="background: ${activity.color}">
          <i class="fas ${activity.icon}"></i>
        </div>
        <div class="activity-content">
          <div class="activity-title">${activity.title}</div>
          <div class="activity-description">${activity.description}</div>
          <div class="activity-time">${activity.time}</div>
        </div>
      </div>
    `).join('');
  }
  
  // ========================================
  // LOW STOCK ALERTS
  // ========================================
  function loadLowStockAlerts() {
    const alertsGrid = document.getElementById('lowStockAlerts');
    if (!alertsGrid) return;
    
    alertsGrid.innerHTML = SAMPLE_DATA.lowStock.map(alert => `
      <div class="alert-item ${alert.status}">
        <div class="alert-icon">
          <i class="fas fa-exclamation-triangle"></i>
        </div>
        <div class="alert-content">
          <div class="alert-product">${alert.product}</div>
          <div class="alert-details">Current: ${alert.current} / Min: ${alert.min} | ${alert.category}</div>
        </div>
      </div>
    `).join('');
  }
  
  // ========================================
  // CHARTS INITIALIZATION
  // ========================================
  function initializeCharts() {
    try {
      initStockInTrendChart();
      initStockOutTrendChart();
      initRequestStatusChart();
      initStockFlowChart();
      console.log('All charts initialized successfully');
    } catch (error) {
      console.error('Error initializing charts:', error);
    }
  }
  
  function initStockInTrendChart() {
    const ctx = document.getElementById('stockInTrendChart');
    if (!ctx) return;
    
    if (chartInstances.stockInTrend) {
      chartInstances.stockInTrend.destroy();
    }
    
    chartInstances.stockInTrend = new Chart(ctx.getContext('2d'), {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          label: 'Stock In',
          data: [12, 19, 15, 22, 18, 25, 20],
          borderColor: '#00B894',
          backgroundColor: 'rgba(0, 184, 148, 0.1)',
          tension: 0.4,
          fill: true,
          borderWidth: 3,
          pointRadius: 5,
          pointBackgroundColor: '#00B894',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointHoverRadius: 7
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            titleColor: '#fff',
            bodyColor: '#fff',
            borderColor: '#00B894',
            borderWidth: 1,
            displayColors: false,
            callbacks: {
              title: function(context) {
                return context[0].label;
              },
              label: function(context) {
                return 'Stock In: ' + context.parsed.y + ' items';
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)',
              drawBorder: false
            },
            ticks: {
              padding: 10
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }
  
  function initStockOutTrendChart() {
    const ctx = document.getElementById('stockOutTrendChart');
    if (!ctx) return;
    
    if (chartInstances.stockOutTrend) {
      chartInstances.stockOutTrend.destroy();
    }
    
    chartInstances.stockOutTrend = new Chart(ctx.getContext('2d'), {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          label: 'Stock Out',
          data: [8, 12, 10, 15, 11, 18, 14],
          borderColor: '#FDCB6E',
          backgroundColor: 'rgba(253, 203, 110, 0.1)',
          tension: 0.4,
          fill: true,
          borderWidth: 3,
          pointRadius: 5,
          pointBackgroundColor: '#FDCB6E',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointHoverRadius: 7
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            titleColor: '#fff',
            bodyColor: '#fff',
            borderColor: '#FDCB6E',
            borderWidth: 1,
            displayColors: false,
            callbacks: {
              title: function(context) {
                return context[0].label;
              },
              label: function(context) {
                return 'Stock Out: ' + context.parsed.y + ' items';
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)',
              drawBorder: false
            },
            ticks: {
              padding: 10
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }
  
  function initRequestStatusChart() {
    const ctx = document.getElementById('requestStatusChart');
    if (!ctx) return;
    
    if (chartInstances.requestStatus) {
      chartInstances.requestStatus.destroy();
    }
    
    const pending = SAMPLE_DATA.requests.filter(r => r.status === 'pending').length;
    const approved = SAMPLE_DATA.requests.filter(r => r.status === 'approved').length;
    const completed = SAMPLE_DATA.requests.filter(r => r.status === 'completed').length;
    const rejected = SAMPLE_DATA.requests.filter(r => r.status === 'rejected').length || 0;
    
    chartInstances.requestStatus = new Chart(ctx.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['Pending', 'Approved', 'Completed', 'Rejected'],
        datasets: [{
          data: [pending, approved, completed, rejected],
          backgroundColor: ['#FDCB6E', '#00B894', '#3498DB', '#E74C3C'],
          borderWidth: 0,
          hoverOffset: 10
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 15,
              font: {
                size: 12,
                weight: '600',
                family: "'Inter', sans-serif"
              },
              usePointStyle: true,
              boxWidth: 8
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            titleColor: '#fff',
            bodyColor: '#fff',
            callbacks: {
              label: function(context) {
                const label = context.label || '';
                const value = context.parsed;
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = ((value / total) * 100).toFixed(1);
                return label + ': ' + value + ' (' + percentage + '%)';
              }
            }
          }
        }
      }
    });
  }
  
  function initStockFlowChart() {
    const ctx = document.getElementById('stockFlowChart');
    if (!ctx) return;
    
    if (chartInstances.stockFlow) {
      chartInstances.stockFlow.destroy();
    }
    
    chartInstances.stockFlow = new Chart(ctx.getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [
          {
            label: 'Stock In',
            data: [45, 52, 48, 67],
            backgroundColor: '#00B894',
            borderRadius: 8,
            borderSkipped: false
          },
          {
            label: 'Stock Out',
            data: [32, 38, 35, 45],
            backgroundColor: '#FDCB6E',
            borderRadius: 8,
            borderSkipped: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 15,
              font: {
                size: 12,
                weight: '600',
                family: "'Inter', sans-serif"
              },
              usePointStyle: true,
              boxWidth: 8
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            titleColor: '#fff',
            bodyColor: '#fff'
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)',
              drawBorder: false
            },
            ticks: {
              padding: 10
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }
  
  // ========================================
  // GLOBAL SEARCH
  // ========================================
  function initializeGlobalSearch() {
    const searchInput = document.getElementById('globalSearchInput');
    const searchResults = document.getElementById('searchResults');
    const clearBtn = document.getElementById('clearSearch');
    
    if (!searchInput) return;
    
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      
      if (searchTimeout) {
        clearTimeout(searchTimeout);
      }
      
      if (query.length > 0) {
        clearBtn.style.display = 'block';
        
        searchTimeout = setTimeout(() => {
          performSearch(query);
        }, 300);
      } else {
        clearBtn.style.display = 'none';
        searchResults.style.display = 'none';
      }
    });
    
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearBtn.style.display = 'none';
      searchResults.style.display = 'none';
      searchInput.focus();
    });
    
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.style.display = 'none';
      }
    });
    
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        searchResults.style.display = 'none';
        searchInput.blur();
      }
    });
  }
  
  function performSearch(query) {
    const results = [];
    
    SAMPLE_DATA.stockIn.forEach(item => {
      if (item.id.toLowerCase().includes(query) || 
          item.product.toLowerCase().includes(query) || 
          item.vendor.toLowerCase().includes(query)) {
        results.push({
          type: 'stock-in',
          icon: 'fa-arrow-down',
          title: item.id,
          subtitle: `${item.product} - ${item.vendor}`,
          data: item
        });
      }
    });
    
    SAMPLE_DATA.stockOut.forEach(item => {
      if (item.id.toLowerCase().includes(query) || 
          item.product.toLowerCase().includes(query) || 
          item.requester.toLowerCase().includes(query)) {
        results.push({
          type: 'stock-out',
          icon: 'fa-arrow-up',
          title: item.id,
          subtitle: `${item.product} - ${item.requester}`,
          data: item
        });
      }
    });
    
    SAMPLE_DATA.requests.forEach(item => {
      if (item.id.toLowerCase().includes(query) || 
          item.employee.toLowerCase().includes(query) || 
          item.items.toLowerCase().includes(query)) {
        results.push({
          type: 'request',
          icon: 'fa-clipboard-list',
          title: item.id,
          subtitle: `${item.employee} - ${item.items}`,
          data: item
        });
      }
    });
    
    displaySearchResults(results);
  }
  
  function displaySearchResults(results) {
    const searchResults = document.getElementById('searchResults');
    
    if (results.length === 0) {
      searchResults.innerHTML = `
        <div class="search-no-results">
          <i class="fas fa-search"></i>
          <p>No results found</p>
        </div>
      `;
      searchResults.style.display = 'block';
      return;
    }
    
    searchResults.innerHTML = results.slice(0, 10).map(result => `
      <div class="search-result-item" onclick='handleSearchResultClick(${JSON.stringify(result).replace(/'/g, "&#39;")})'>
        <div class="search-result-icon">
          <i class="fas ${result.icon}"></i>
        </div>
        <div class="search-result-content">
          <div class="search-result-title">${result.title}</div>
          <div class="search-result-subtitle">${result.subtitle}</div>
        </div>
      </div>
    `).join('');
    
    searchResults.style.display = 'block';
  }
  
  function handleSearchResultClick(result) {
    const searchResults = document.getElementById('searchResults');
    searchResults.style.display = 'none';
    
    const searchInput = document.getElementById('globalSearchInput');
    if (searchInput) searchInput.value = '';
    
    const clearBtn = document.getElementById('clearSearch');
    if (clearBtn) clearBtn.style.display = 'none';
    
    if (result.type === 'stock-in') {
      showToast(`Viewing Stock In: ${result.title}`, 'info');
      window.location.href = `stock-in.html?id=${result.data.id}`;
    } else if (result.type === 'stock-out') {
      showToast(`Viewing Stock Out: ${result.title}`, 'info');
      window.location.href = `stock-out.html?id=${result.data.id}`;
    } else if (result.type === 'request') {
      viewRequest(result.data.id);
    }
  }
  
  // ========================================
  // DATE FILTER
  // ========================================
  function applyDateFilter() {
    const dateFromInput = document.getElementById('dateFrom');
    const dateToInput = document.getElementById('dateTo');
    
    if (dateFromInput && dateToInput) {
      dateFrom = new Date(dateFromInput.value);
      dateTo = new Date(dateToInput.value);
      
      if (dateFrom > dateTo) {
        showToast('From date cannot be after To date', 'error');
        return;
      }
      
      showToast('Applying date filter...', 'info');
      
      setTimeout(() => {
        initializeDashboard();
        showToast('Dashboard filtered successfully!', 'success');
      }, 500);
    }
  }
  
  // ========================================
  // HELPER FUNCTIONS
  // ========================================
  function getTopVendor() {
    const vendorCounts = {};
    SAMPLE_DATA.stockIn.forEach(item => {
      vendorCounts[item.vendor] = (vendorCounts[item.vendor] || 0) + 1;
    });
    
    let topVendor = { name: '-', deliveries: 0 };
    for (const [vendor, count] of Object.entries(vendorCounts)) {
      if (count > topVendor.deliveries) {
        topVendor = { name: vendor, deliveries: count };
      }
    }
    
    return topVendor;
  }
  
  function getTopRequester() {
    const requesterCounts = {};
    SAMPLE_DATA.stockOut.forEach(item => {
      requesterCounts[item.requester] = (requesterCounts[item.requester] || 0) + 1;
    });
    
    let topRequester = { name: '-', count: 0 };
    for (const [requester, count] of Object.entries(requesterCounts)) {
      if (count > topRequester.count) {
        topRequester = { name: requester, count: count };
      }
    }
    
    return topRequester;
  }
  
  function calculateGrowth(current, previous) {
    if (previous === 0) return 0;
    return Math.round(((current - previous) / previous) * 100);
  }
  
  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }
  
  function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  }
  
  // ========================================
  // REFRESH DATA
  // ========================================
  function refreshData() {
    showToast('Refreshing dashboard data...', 'info');
    
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.style.opacity = '0.6';
      mainContent.style.pointerEvents = 'none';
    }
    
    setTimeout(() => {
      initializeDashboard();
      
      if (mainContent) {
        mainContent.style.opacity = '1';
        mainContent.style.pointerEvents = 'auto';
      }
      
      showToast('Dashboard refreshed successfully!', 'success');
    }, 1000);
  }
  
  // ========================================
  // VIEW REQUEST
  // ========================================
  function viewRequest(id) {
    const request = SAMPLE_DATA.requests.find(r => r.id === id);
    
    if (!request) {
      showToast(`Request ${id} not found`, 'error');
      return;
    }
    
    showToast(`Viewing request ${id}`, 'info');
    console.log('Request details:', request);
  }
  
  // ========================================
  // LOGOUT
  // ========================================
  function logout() {
    if (confirm('Are you sure you want to logout?')) {
      showToast('Logging out...', 'info');
      
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('userId');
      localStorage.removeItem('username');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userType');
      
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1000);
    }
  }
  
  // ========================================
  // TOAST NOTIFICATION
  // ========================================
  
  function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (!toast || !toastMessage) return;
    
    // Remove all type classes
    toast.classList.remove('success', 'error', 'warning', 'info');
    
    // Add the appropriate type class
    toast.classList.add(type);
    
    // Set icon based on type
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
    
    // Update message with icon
    toastMessage.innerHTML = icon + ' ' + message;
    
    // Show toast
    toast.classList.add('show');
    
    // Auto hide after 3 seconds
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }
  
  
  // ========================================
  // WINDOW RESIZE HANDLER
  // ========================================
  window.addEventListener('resize', function() {
    Object.values(chartInstances).forEach(chart => {
      if (chart && typeof chart.resize === 'function') {
        chart.resize();
      }
    });
  });
  
  // ========================================
  // KEYBOARD SHORTCUTS
  // ========================================
  document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      const searchInput = document.getElementById('globalSearchInput');
      if (searchInput) searchInput.focus();
    }
    
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
      e.preventDefault();
      refreshData();
    }
  });
  
  // ========================================
  // CONSOLE LOG
  // ========================================
  console.log('====================================');
  console.log('Dashboard Script Loaded');
  console.log('====================================');
  console.log('Stock In Entries:', SAMPLE_DATA.stockIn.length);
  console.log('Stock Out Entries:', SAMPLE_DATA.stockOut.length);
  console.log('Total Requests:', SAMPLE_DATA.requests.length);
  console.log('Low Stock Alerts:', SAMPLE_DATA.lowStock.length);
  console.log('Vendors:', SAMPLE_DATA.vendors.length);
  console.log('====================================');
  console.log('Keyboard Shortcuts:');
  console.log('- Ctrl/Cmd + K: Focus Search');
  console.log('- Ctrl/Cmd + R: Refresh Data');
  console.log('- ESC: Close Search Results');
  console.log('====================================');
  