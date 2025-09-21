/**
 * NeoBrutalism Admin Dashboard JavaScript
 * Modern, Interactive, and Brutal!
 */

$(document).ready(function () {
  // ====================================
  // MOBILE SIDEBAR FUNCTIONALITY
  // ====================================

  const $sidebar = $("#sidebar");
  const $sidebarOverlay = $("#sidebar-overlay");
  const $mobileMenuButton = $("#mobile-menu-button");

  // Toggle mobile sidebar
  $mobileMenuButton.on("click", function () {
    $sidebar.toggleClass("-translate-x-full");
    $sidebarOverlay.toggleClass("hidden");

    // Add shake animation to button
    $(this).addClass("shake-animation");
    setTimeout(() => {
      $(this).removeClass("shake-animation");
    }, 500);
  });

  // Close sidebar when clicking overlay
  $sidebarOverlay.on("click", function () {
    $sidebar.addClass("-translate-x-full");
    $sidebarOverlay.addClass("hidden");
  });

  // Close sidebar on window resize if desktop
  $(window).on("resize", function () {
    if ($(window).width() >= 1024) {
      $sidebar.removeClass("-translate-x-full");
      $sidebarOverlay.addClass("hidden");
    }
  });

  // ====================================
  // USER DROPDOWN FUNCTIONALITY
  // ====================================

  const $userMenuButton = $("#user-menu-button");
  const $userDropdown = $("#user-dropdown");

  $userMenuButton.on("click", function (e) {
    e.stopPropagation();
    $userDropdown.toggleClass("hidden");

    // Rotate chevron icon
    const $chevron = $(this).find(".fa-chevron-down");
    $chevron.toggleClass("rotate-180");
  });

  // Close dropdown when clicking outside
  $(document).on("click", function () {
    $userDropdown.addClass("hidden");
    $userMenuButton.find(".fa-chevron-down").removeClass("rotate-180");
  });

  // ====================================
  // SIDEBAR LINK ANIMATIONS
  // ====================================

  $(".sidebar-link")
    .on("mouseenter", function () {
      $(this).addClass("float-animation");
    })
    .on("mouseleave", function () {
      $(this).removeClass("float-animation");
    });

  // ====================================
  // DATATABLES INITIALIZATION
  // ====================================

  // Sample data for recent orders
  const ordersData = [
    [
      "ORD-2401",
      "John Doe",
      "Premium Package",
      "$299.99",
      "Completed",
      "2024-01-15",
      "",
    ],
    [
      "ORD-2402",
      "Jane Smith",
      "Basic Package",
      "$99.99",
      "Processing",
      "2024-01-14",
      "",
    ],
    [
      "ORD-2403",
      "Mike Johnson",
      "Enterprise Package",
      "$599.99",
      "Pending",
      "2024-01-13",
      "",
    ],
    [
      "ORD-2404",
      "Sarah Wilson",
      "Starter Kit",
      "$49.99",
      "Cancelled",
      "2024-01-12",
      "",
    ],
    [
      "ORD-2405",
      "David Brown",
      "Pro Tools",
      "$199.99",
      "Completed",
      "2024-01-11",
      "",
    ],
  ];

  // Initialize Orders Table if it exists
  if ($("#ordersTable").length) {
    $("#ordersTable").DataTable({
      data: ordersData,
      pageLength: 5,
      responsive: true,
      dom: '<"neobrutalism-top"<"neobrutalism-length"l><"neobrutalism-search"f>><"neobrutalism-table-wrapper"t><"neobrutalism-bottom"<"neobrutalism-info"i><"neobrutalism-pagination"p>>',
      lengthMenu: [
        [5, 10, 25, 50, -1],
        [5, 10, 25, 50, "All"],
      ],
      stripeClasses: ["stripe-1", "stripe-2"],
      width: "100%",
      columnDefs: [
        {
          targets: 4, // Status column
          render: function (data, type, row) {
            let statusClass = "";
            switch (data.toLowerCase()) {
              case "completed":
                statusClass = "status-completed";
                break;
              case "processing":
                statusClass = "status-processing";
                break;
              case "pending":
                statusClass = "status-pending";
                break;
              case "cancelled":
                statusClass = "status-cancelled";
                break;
            }
            return `<span class="status-badge ${statusClass}">${data}</span>`;
          },
        },
        {
          targets: 6, // Actions column
          render: function (data, type, row) {
            return `
            <a href="#" class="action-btn action-btn-primary" onclick="viewOrder('${row[0]}')">
              <i class="fas fa-eye"></i>
            </a>
            <a href="#" class="action-btn action-btn-secondary" onclick="editOrder('${row[0]}')">
              <i class="fas fa-edit"></i>
            </a>
            <a href="#" class="action-btn action-btn-danger" onclick="deleteOrder('${row[0]}')">
              <i class="fas fa-trash"></i>
            </a>
          `;
          },
        },
      ],
    });
  }

  // Order action functions
  window.viewOrder = function (id) {
    Swal.fire({
      title: "ORDER DETAILS",
      text: `Viewing order with ID: ${id}`,
      icon: "info",
    });
  };

  window.editOrder = function (id) {
    Swal.fire({
      title: "EDIT ORDER",
      text: `Editing order with ID: ${id}`,
      icon: "info",
    });
  };

  // Refresh table function
  $("#refreshTable").on("click", function () {
    // Show loading animation
    $(this).html('<i class="fas fa-spinner fa-spin mr-1"></i> LOADING...');

    // Simulate server request delay
    setTimeout(() => {
      if ($.fn.dataTable.isDataTable("#ordersTable")) {
        // Reload the table
        $("#ordersTable").DataTable().ajax.reload();
        // Or alternatively just redraw if no ajax
        $("#ordersTable").DataTable().draw();
      }

      // Show success message
      Swal.fire({
        title: "TABLE REFRESHED!",
        text: "The orders table has been refreshed successfully!",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });

      // Reset button
      $(this).html('<i class="fas fa-sync-alt mr-1"></i> REFRESH');
    }, 800);
  });

  window.deleteOrder = function (id) {
    Swal.fire({
      title: "DELETE ORDER?",
      text: `Are you sure you want to delete order ${id}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "YES, DELETE!",
    });
  };

  // ====================================
  // CHART.JS IMPLEMENTATIONS
  // ====================================

  // Revenue Chart (Line Chart) - Enhanced with more realistic data
  const revenueCtx = document.getElementById("revenueChart").getContext("2d");

  // Generate more realistic revenue data with seasonal patterns
  const currentYear = new Date().getFullYear();
  const revenueData = [
    85000, // Jan - post-holiday dip
    92000, // Feb - recovery
    110000, // Mar - spring growth
    125000, // Apr - good quarter
    140000, // May - peak spring
    165000, // Jun - summer boost
    178000, // Jul - summer peak
    172000, // Aug - slight decline
    185000, // Sep - back to school/work
    195000, // Oct - autumn growth
    220000, // Nov - pre-holiday surge
    245000, // Dec - holiday peak
  ];

  const revenueChart = new Chart(revenueCtx, {
    type: "line",
    data: {
      labels: [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ],
      datasets: [
        {
          label: `Revenue ${currentYear} ($)`,
          data: revenueData,
          borderColor: "#FF6B6B",
          backgroundColor: "rgba(255, 107, 107, 0.1)",
          borderWidth: 4,
          tension: 0.3,
          pointBackgroundColor: "#FF6B6B",
          pointBorderColor: "#000000",
          pointBorderWidth: 3,
          pointRadius: 7,
          pointHoverRadius: 10,
          pointHoverBackgroundColor: "#FF6B6B",
          pointHoverBorderColor: "#000000",
          pointHoverBorderWidth: 4,
          fill: true,
        },
        {
          label: `Target ${currentYear} ($)`,
          data: [
            90000, 95000, 100000, 120000, 135000, 160000, 175000, 170000,
            180000, 190000, 210000, 230000,
          ],
          borderColor: "#4ECDC4",
          backgroundColor: "rgba(78, 205, 196, 0.05)",
          borderWidth: 3,
          borderDash: [10, 5],
          tension: 0.2,
          pointBackgroundColor: "#4ECDC4",
          pointBorderColor: "#000000",
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 8,
          fill: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 1.8, // FIXED: Control chart height-to-width ratio
      interaction: {
        intersect: false,
        mode: "index",
      },
      plugins: {
        title: {
          display: true,
          text: `Monthly Revenue Performance - ${currentYear}`,
          font: {
            family: "Space Grotesk",
            weight: "bold",
            size: 16,
          },
          color: "#2D3748",
          padding: 20,
        },
        legend: {
          position: "top",
          labels: {
            font: {
              family: "Space Grotesk",
              weight: "bold",
              size: 14,
            },
            color: "#2D3748",
            padding: 20,
            usePointStyle: true,
            pointStyle: "circle",
          },
        },
        tooltip: {
          backgroundColor: "#FFFFFF",
          titleColor: "#2D3748",
          bodyColor: "#2D3748",
          borderColor: "#000000",
          borderWidth: 3,
          cornerRadius: 8,
          titleFont: {
            family: "Space Grotesk",
            weight: "bold",
            size: 14,
          },
          bodyFont: {
            family: "Space Grotesk",
            weight: "bold",
            size: 13,
          },
          callbacks: {
            label: function (context) {
              return (
                context.dataset.label +
                ": $" +
                context.parsed.y.toLocaleString()
              );
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: "rgba(0, 0, 0, 0.1)",
            lineWidth: 1,
            drawBorder: true,
          },
          border: {
            color: "#000000",
            width: 3,
          },
          ticks: {
            font: {
              family: "Space Grotesk",
              weight: "bold",
              size: 12,
            },
            color: "#2D3748",
            callback: function (value) {
              return "$" + value / 1000 + "K";
            },
            maxTicksLimit: 6, // FIXED: Limit Y-axis ticks for cleaner look
          },
          title: {
            display: true,
            text: "Revenue (USD)",
            font: {
              family: "Space Grotesk",
              weight: "bold",
              size: 14,
            },
            color: "#2D3748",
          },
        },
        x: {
          grid: {
            display: false, // FIXED: Hide X grid lines for cleaner look
          },
          border: {
            color: "#000000",
            width: 3,
          },
          ticks: {
            font: {
              family: "Space Grotesk",
              weight: "bold",
              size: 12,
            },
            color: "#2D3748",
            maxRotation: 45, // FIXED: Angle the labels to avoid overlapping
            minRotation: 45,
          },
          title: {
            display: true,
            text: "Month",
            font: {
              family: "Space Grotesk",
              weight: "bold",
              size: 14,
            },
            color: "#2D3748",
          },
        },
      },
      animation: {
        duration: 2000,
        easing: "easeOutQuart",
      },
    },
  });

  // User Analytics Chart (Doughnut Chart)
  const userCtx = document.getElementById("userChart").getContext("2d");
  const userChart = new Chart(userCtx, {
    type: "doughnut",
    data: {
      labels: ["Desktop", "Mobile", "Tablet", "Smart TV", "Other"],
      datasets: [
        {
          data: [55, 30, 8, 5, 2],
          backgroundColor: [
            "#FF6B6B",
            "#4ECDC4",
            "#45B7D1",
            "#FFA726",
            "#66BB6A",
          ],
          borderColor: "#000000",
          borderWidth: 4,
          hoverBorderWidth: 6,
          hoverOffset: 15,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 1.8, // FIXED: Control chart height-to-width ratio
      cutout: "60%",
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            font: {
              family: "Space Grotesk",
              weight: "bold",
              size: 14,
            },
            color: "#2D3748",
            padding: 20,
            usePointStyle: true,
            pointStyle: "circle",
          },
        },
        title: {
          display: true,
          text: "Device Usage Distribution",
          font: {
            family: "Space Grotesk",
            weight: "bold",
            size: 16,
          },
          color: "#2D3748",
          padding: 20,
        },
        tooltip: {
          backgroundColor: "#FFFFFF",
          titleColor: "#2D3748",
          bodyColor: "#2D3748",
          borderColor: "#000000",
          borderWidth: 3,
          cornerRadius: 8,
          titleFont: {
            family: "Space Grotesk",
            weight: "bold",
            size: 14,
          },
          bodyFont: {
            family: "Space Grotesk",
            weight: "bold",
            size: 13,
          },
          callbacks: {
            label: function (context) {
              return context.label + ": " + context.parsed + "%";
            },
          },
        },
      },
      animation: {
        animateRotate: true,
        animateScale: true,
        duration: 2000,
        easing: "easeOutBounce",
      },
    },
  });

  // ====================================
  // SWEETALERT2 IMPLEMENTATIONS
  // ====================================

  // Configure SweetAlert2 default settings
  const SwalConfig = {
    customClass: {
      popup: "swal2-brutal-popup",
      title: "swal2-brutal-title",
      content: "swal2-brutal-content",
      confirmButton: "swal2-brutal-confirm",
      cancelButton: "swal2-brutal-cancel",
    },
    buttonsStyling: false,
  };

  // Success Alert
  $("#successAlert").on("click", function () {
    Swal.fire({
      ...SwalConfig,
      icon: "success",
      title: "SUCCESS!",
      text: "Operation completed successfully! Everything is working perfectly.",
      confirmButtonText: "AWESOME!",
      timer: 3000,
      timerProgressBar: true,
    });
  });

  // Warning Alert
  $("#warningAlert").on("click", function () {
    Swal.fire({
      ...SwalConfig,
      icon: "warning",
      title: "WARNING!",
      text: "Please be careful! This action needs your attention.",
      confirmButtonText: "GOT IT!",
      showCancelButton: true,
      cancelButtonText: "CANCEL",
    });
  });

  // Error Alert
  $("#errorAlert").on("click", function () {
    Swal.fire({
      ...SwalConfig,
      icon: "error",
      title: "ERROR!",
      text: "Oops! Something went wrong. Please try again.",
      confirmButtonText: "TRY AGAIN",
      footer:
        '<a href="#" style="color: #FF6B6B; font-weight: bold;">Need help? Contact support</a>',
    });
  });

  // ====================================
  // ANIMATION UTILITIES
  // ====================================

  // Add bounce animation to cards on load
  $(".card-brutal").each(function (index) {
    setTimeout(() => {
      $(this).addClass("loading-bounce");
      setTimeout(() => {
        $(this).removeClass("loading-bounce");
      }, 2000);
    }, index * 200);
  });

  // Add pulse animation to notification badges
  $(".bg-danger, .bg-primary").each(function () {
    if ($(this).text().trim() !== "") {
      $(this).addClass("pulse-animation");
    }
  });

  // ====================================
  // UTILITY FUNCTIONS
  // ====================================

  // Format numbers with commas
  window.formatNumber = function (num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Animate counter numbers
  window.animateCounter = function (element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      element.textContent = Math.floor(start).toLocaleString();
      if (start >= target) {
        element.textContent = target.toLocaleString();
        clearInterval(timer);
      }
    }, 16);
  };

  // Add loading state to buttons
  window.addButtonLoading = function (button, text = "Loading...") {
    const originalText = button.innerHTML;
    button.innerHTML = `<i class="fas fa-spinner fa-spin mr-2"></i>${text}`;
    button.disabled = true;

    return function () {
      button.innerHTML = originalText;
      button.disabled = false;
    };
  };

  // ====================================
  // ENHANCED TABLE ACTION FUNCTIONS
  // ====================================

  window.viewOrder = function (orderId) {
    // Find order data based on ID
    const orderData = ordersData.find((order) => order[0] === orderId);

    if (!orderData) {
      Swal.fire({
        ...SwalConfig,
        icon: "error",
        title: "ORDER NOT FOUND!",
        text: "The requested order could not be found.",
        confirmButtonText: "OK",
      });
      return;
    }

    const [id, customer, product, price, status, date] = orderData;

    // Generate additional mock data for better presentation
    const mockData = {
      email: `${customer.toLowerCase().replace(/\s+/g, ".")}@example.com`,
      phone:
        "+1 (555) " +
        Math.floor(Math.random() * 900 + 100) +
        "-" +
        Math.floor(Math.random() * 9000 + 1000),
      address:
        ["123 Business St", "456 Corporate Ave", "789 Enterprise Blvd"][
          Math.floor(Math.random() * 3)
        ] +
        ", " +
        ["New York, NY", "Los Angeles, CA", "Chicago, IL", "Houston, TX"][
          Math.floor(Math.random() * 4)
        ],
      paymentMethod: [
        "Credit Card (**** 1234)",
        "PayPal",
        "Bank Transfer",
        "Stripe",
      ][Math.floor(Math.random() * 4)],
      notes: [
        "Standard delivery requested",
        "Priority customer",
        "Express shipping",
        "Regular service",
      ][Math.floor(Math.random() * 4)],
    };

    Swal.fire({
      ...SwalConfig,
      title: "ORDER DETAILS",
      html: `
        <div class="text-left space-y-4" style="max-width: 100%;">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-3">
              <div class="border-b-2 border-black pb-2">
                <p class="text-sm font-bold text-gray-600 uppercase">Order Information</p>
              </div>
              <p><strong>Order ID:</strong> <span class="text-primary">${id}</span></p>
              <p><strong>Product/Service:</strong> ${product}</p>
              <p><strong>Amount:</strong> <span class="text-success font-bold">${price}</span></p>
              <p><strong>Status:</strong> <span class="status-badge status-${status
                .toLowerCase()
                .replace(/\s+/g, "-")}">${status}</span></p>
              <p><strong>Order Date:</strong> ${date}</p>
            </div>
            <div class="space-y-3">
              <div class="border-b-2 border-black pb-2">
                <p class="text-sm font-bold text-gray-600 uppercase">Customer Details</p>
              </div>
              <p><strong>Customer:</strong> ${customer}</p>
              <p><strong>Email:</strong> <a href="mailto:${
                mockData.email
              }" class="text-accent">${mockData.email}</a></p>
              <p><strong>Phone:</strong> <a href="tel:${
                mockData.phone
              }" class="text-accent">${mockData.phone}</a></p>
              <p><strong>Address:</strong> ${mockData.address}</p>
              <p><strong>Payment:</strong> ${mockData.paymentMethod}</p>
            </div>
          </div>
          <div class="mt-6 pt-4 border-t-2 border-black">
            <p class="text-sm font-bold text-gray-600 uppercase mb-2">Additional Notes</p>
            <p class="bg-pastel-blue p-3 rounded border-2 border-black">${
              mockData.notes
            }</p>
          </div>
        </div>
      `,
      confirmButtonText: "CLOSE",
      width: 700,
      showClass: {
        popup: "animate__animated animate__fadeInDown animate__faster",
      },
      hideClass: {
        popup: "animate__animated animate__fadeOutUp animate__faster",
      },
    });
  };

  window.editOrder = function (orderId) {
    // Find order data based on ID
    const orderData = ordersData.find((order) => order[0] === orderId);

    if (!orderData) {
      Swal.fire({
        ...SwalConfig,
        icon: "error",
        title: "ORDER NOT FOUND!",
        text: "The requested order could not be found.",
        confirmButtonText: "OK",
      });
      return;
    }

    const [id, customer, product, price, status, date] = orderData;

    Swal.fire({
      ...SwalConfig,
      title: "EDIT ORDER",
      html: `
        <div class="text-left space-y-4" style="max-width: 100%;">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-4">
              <div>
                <label class="block font-bold mb-2 text-dark">Order Status:</label>
                <select id="orderStatus" class="w-full p-3 border-3 border-black rounded-lg font-bold bg-white">
                  <option value="Pending" ${
                    status === "Pending" ? "selected" : ""
                  }>Pending</option>
                  <option value="In Progress" ${
                    status === "In Progress" ? "selected" : ""
                  }>In Progress</option>
                  <option value="Completed" ${
                    status === "Completed" ? "selected" : ""
                  }>Completed</option>
                  <option value="Active" ${
                    status === "Active" ? "selected" : ""
                  }>Active</option>
                  <option value="Cancelled" ${
                    status === "Cancelled" ? "selected" : ""
                  }>Cancelled</option>
                </select>
              </div>
              <div>
                <label class="block font-bold mb-2 text-dark">Priority Level:</label>
                <select id="priorityLevel" class="w-full p-3 border-3 border-black rounded-lg font-bold bg-white">
                  <option value="Low">Low Priority</option>
                  <option value="Medium" selected>Medium Priority</option>
                  <option value="High">High Priority</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
            </div>
            <div class="space-y-4">
              <div>
                <label class="block font-bold mb-2 text-dark">Estimated Completion:</label>
                <input type="date" id="completionDate" class="w-full p-3 border-3 border-black rounded-lg font-bold" 
                       value="${
                         new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
                           .toISOString()
                           .split("T")[0]
                       }">
              </div>
              <div>
                <label class="block font-bold mb-2 text-dark">Assigned To:</label>
                <select id="assignedTo" class="w-full p-3 border-3 border-black rounded-lg font-bold bg-white">
                  <option value="John Smith">John Smith (Senior Dev)</option>
                  <option value="Sarah Johnson">Sarah Johnson (UI/UX)</option>
                  <option value="Mike Chen">Mike Chen (Backend)</option>
                  <option value="Lisa Garcia">Lisa Garcia (Project Manager)</option>
                </select>
              </div>
            </div>
          </div>
          <div class="mt-4">
            <label class="block font-bold mb-2 text-dark">Order Notes:</label>
            <textarea id="orderNotes" class="w-full p-3 border-3 border-black rounded-lg font-bold" rows="3" 
                      placeholder="Add any additional notes or special instructions...">Customer requests regular updates. High-quality delivery expected.</textarea>
          </div>
          <div class="mt-4 p-3 bg-pastel-yellow border-2 border-black rounded">
            <p class="text-sm"><strong>Order ID:</strong> ${id}</p>
            <p class="text-sm"><strong>Customer:</strong> ${customer}</p>
            <p class="text-sm"><strong>Product:</strong> ${product}</p>
            <p class="text-sm"><strong>Value:</strong> ${price}</p>
          </div>
        </div>
      `,
      confirmButtonText: "SAVE CHANGES",
      showCancelButton: true,
      cancelButtonText: "CANCEL",
      width: 800,
      preConfirm: () => {
        const status = document.getElementById("orderStatus").value;
        const priority = document.getElementById("priorityLevel").value;
        const completion = document.getElementById("completionDate").value;
        const assignedTo = document.getElementById("assignedTo").value;
        const notes = document.getElementById("orderNotes").value;

        if (!status || !completion || !assignedTo) {
          Swal.showValidationMessage("Please fill in all required fields");
          return false;
        }

        return { status, priority, completion, assignedTo, notes };
      },
      showClass: {
        popup: "animate__animated animate__fadeInLeft animate__faster",
      },
      hideClass: {
        popup: "animate__animated animate__fadeOutRight animate__faster",
      },
    }).then((result) => {
      if (result.isConfirmed) {
        const { status, priority, completion, assignedTo, notes } =
          result.value;

        // Simulate loading
        Swal.fire({
          ...SwalConfig,
          title: "UPDATING ORDER...",
          html: "Please wait while we save your changes",
          allowOutsideClick: false,
          allowEscapeKey: false,
          showConfirmButton: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });

        // Simulate API call delay
        setTimeout(() => {
          Swal.fire({
            ...SwalConfig,
            icon: "success",
            title: "ORDER UPDATED!",
            html: `
              <div class="text-left">
                <p>Order <strong>${id}</strong> has been successfully updated:</p>
                <ul class="mt-3 space-y-1">
                  <li>• Status: <strong>${status}</strong></li>
                  <li>• Priority: <strong>${priority}</strong></li>
                  <li>• Assigned to: <strong>${assignedTo}</strong></li>
                  <li>• Completion date: <strong>${completion}</strong></li>
                </ul>
              </div>
            `,
            timer: 4000,
            timerProgressBar: true,
          });

          // Update the table row (in a real app, this would refresh from server)
          setTimeout(() => {
            location.reload(); // Simple refresh for demo
          }, 4000);
        }, 1500);
      }
    });
  };

  window.deleteOrder = function (orderId) {
    // Find order data for better context
    const orderData = ordersData.find((order) => order[0] === orderId);

    if (!orderData) {
      Swal.fire({
        ...SwalConfig,
        icon: "error",
        title: "ORDER NOT FOUND!",
        text: "The requested order could not be found.",
        confirmButtonText: "OK",
      });
      return;
    }

    const [id, customer, product, price, status] = orderData;

    Swal.fire({
      ...SwalConfig,
      icon: "warning",
      title: "DELETE ORDER?",
      html: `
        <div class="text-left">
          <p class="mb-4 text-lg">Are you absolutely sure you want to delete this order?</p>
          <div class="bg-pastel-pink p-4 rounded border-2 border-black mb-4">
            <p><strong>Order ID:</strong> ${id}</p>
            <p><strong>Customer:</strong> ${customer}</p>
            <p><strong>Product:</strong> ${product}</p>
            <p><strong>Value:</strong> ${price}</p>
            <p><strong>Status:</strong> <span class="status-badge status-${status
              .toLowerCase()
              .replace(/\s+/g, "-")}">${status}</span></p>
          </div>
          <div class="bg-red-100 p-3 rounded border-2 border-red-400">
            <p class="text-red-800 font-bold text-sm">⚠️ WARNING: This action cannot be undone!</p>
            <p class="text-red-700 text-sm">All related data, files, and history will be permanently removed.</p>
          </div>
        </div>
      `,
      confirmButtonText: "YES, DELETE!",
      showCancelButton: true,
      cancelButtonText: "CANCEL",
      confirmButtonColor: "#EF5350",
      width: 600,
      showClass: {
        popup: "animate__animated animate__shakeX animate__faster",
      },
    }).then((result) => {
      if (result.isConfirmed) {
        // Show loading state
        Swal.fire({
          ...SwalConfig,
          title: "DELETING ORDER...",
          html: "Please wait while we remove the order from the system",
          allowOutsideClick: false,
          allowEscapeKey: false,
          showConfirmButton: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });

        // Simulate API call delay
        setTimeout(() => {
          Swal.fire({
            ...SwalConfig,
            icon: "success",
            title: "ORDER DELETED!",
            html: `
              <div class="text-center">
                <p>Order <strong>${id}</strong> has been permanently deleted.</p>
                <p class="text-sm text-gray-600 mt-2">Customer <strong>${customer}</strong> has been notified.</p>
              </div>
            `,
            timer: 3000,
            timerProgressBar: true,
          });

          // Remove from table (in a real app, this would refresh from server)
          setTimeout(() => {
            location.reload(); // Simple refresh for demo
          }, 3000);
        }, 1500);
      }
    });
  };

  // ====================================
  // INITIALIZATION COMPLETE
  // ====================================

  // ====================================
  // PERFORMANCE OPTIMIZATIONS
  // ====================================

  // Debounce function for search
  window.debounce = function (func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        timeout = null;
        if (!immediate) func(...args);
      };
      const callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func(...args);
    };
  };

  // Lazy loading for heavy components
  window.LazyLoader = {
    init: function () {
      this.observeElements();
    },

    observeElements: function () {
      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.loadComponent(entry.target);
              observer.unobserve(entry.target);
            }
          });
        });

        document.querySelectorAll("[data-lazy]").forEach((el) => {
          observer.observe(el);
        });
      }
    },

    loadComponent: function (element) {
      const component = element.dataset.lazy;
      switch (component) {
        case "chart":
          element.classList.add("fade-in");
          break;
        case "table":
          element.classList.add("slide-in-right");
          break;
        default:
          element.classList.add("bounce-in");
      }
    },
  };

  // Initialize lazy loader
  LazyLoader.init();

  // Add smooth scrolling for better UX
  window.smoothScrollTo = function (target, duration = 1000) {
    const targetElement = document.querySelector(target);
    if (!targetElement) return;

    const startPosition = window.pageYOffset;
    const targetPosition = targetElement.offsetTop - 100;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = ease(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function ease(t, b, c, d) {
      t /= d / 2;
      if (t < 1) return (c / 2) * t * t + b;
      t--;
      return (-c / 2) * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
  };

  // Enhanced error handling
  window.ErrorHandler = {
    logError: function (error, context = "Unknown") {
      console.error(`NeoBrutalism Dashboard Error [${context}]:`, error);

      // In production, you might want to send this to an error tracking service
      if (typeof window.gtag !== "undefined") {
        gtag("event", "exception", {
          description: error.message,
          fatal: false,
        });
      }
    },

    showUserError: function (message, title = "OOPS!") {
      Swal.fire({
        icon: "error",
        title: title,
        text: message,
        customClass: {
          popup: "swal2-brutal-popup",
          title: "swal2-brutal-title",
          content: "swal2-brutal-content",
          confirmButton: "swal2-brutal-confirm",
        },
        buttonsStyling: false,
      });
    },
  };

  // Memory management for charts
  window.ChartManager = {
    charts: {},

    register: function (id, chart) {
      this.charts[id] = chart;
    },

    destroy: function (id) {
      if (this.charts[id]) {
        this.charts[id].destroy();
        delete this.charts[id];
      }
    },

    destroyAll: function () {
      Object.keys(this.charts).forEach((id) => {
        this.destroy(id);
      });
    },
  };

  // Register charts with manager
  ChartManager.register("revenue", revenueChart);
  ChartManager.register("user", userChart);

  // Cleanup on page unload
  window.addEventListener("beforeunload", () => {
    ChartManager.destroyAll();
  });

  // Enhanced mobile detection and handling
  window.MobileHelper = {
    isMobile: function () {
      return (
        window.innerWidth <= 768 ||
        /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        )
      );
    },

    optimizeForMobile: function () {
      if (this.isMobile()) {
        // Reduce animation duration on mobile
        document.documentElement.style.setProperty(
          "--transition",
          "all 0.2s ease"
        );

        // Optimize table for mobile
        $(".dataTables_wrapper").addClass("mobile-optimized");

        // Reduce shadow complexity on mobile
        $(".card-brutal").css("box-shadow", "4px 4px 0px 0px rgba(0,0,0,1)");
      }
    },
  };

  // Initialize mobile optimizations
  MobileHelper.optimizeForMobile();

  // Service Worker registration for PWA (if needed)
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          console.log("SW registered: ", registration);
        })
        .catch((registrationError) => {
          console.log("SW registration failed: ", registrationError);
        });
    });
  }

  // ====================================
  // INITIALIZATION COMPLETE
  // ====================================

  console.log("🚀 NeoBrutalism Admin Dashboard initialized successfully!");
  console.log("💪 All systems are brutal and ready to go!");
  console.log("📊 Enhanced with realistic data and modern interactions!");

  // Show enhanced welcome message
  setTimeout(() => {
    Swal.fire({
      ...SwalConfig,
      icon: "success",
      title: "WELCOME!",
      html: `
        <div class="text-center">
          <p class="mb-3">NeoBrutalism Admin Dashboard is ready!</p>
          <p class="text-sm text-gray-600">✨ Enhanced charts, improved tables, and brutal styling!</p>
        </div>
      `,
      timer: 4000,
      timerProgressBar: true,
      toast: true,
      position: "top-end",
      showConfirmButton: false,
    });
  }, 1000);
});

// ====================================
// PERFORMANCE MONITORING
// ====================================

// Monitor page load time
window.addEventListener("load", function () {
  const loadTime = performance.now();
  console.log(`📊 Page loaded in ${Math.round(loadTime)}ms`);

  if (loadTime > 3000) {
    console.warn("⚡ Consider optimizing load time for better performance");
  }
});

// Monitor memory usage (if available)
if ("memory" in performance) {
  setInterval(() => {
    const memory = performance.memory;
    if (memory.usedJSHeapSize > 50000000) {
      // 50MB
      console.warn("🧠 High memory usage detected");
    }
  }, 30000);
}
