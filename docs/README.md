# NeoBrutalism Admin Dashboard

**Modern, Bold, and Functional Admin Template with Soft NeoBrutalism Design**

![NeoBrutalism Admin Dashboard](https://via.placeholder.com/800x400/FF6B6B/FFFFFF?text=NeoBrutalism+Admin+Dashboard)

## 🎯 Overview

NeoBrutalism Admin Dashboard adalah template admin yang modern dan unik dengan gaya **Soft NeoBrutalism**. Template ini dirancang sebagai alternatif yang segar untuk template populer seperti SBAdmin2 dan AdminLTE, dengan fokus pada kontras yang bold namun tetap lembut, penggunaan warna pastel, dan shadow yang tegas namun tidak menusuk mata.

## ✨ Key Features

### 🎨 Design & Styling

- **Soft NeoBrutalism Style**: Kombinasi sempurna antara bold dan lembut
- **Warna Pastel**: Palette warna yang nyaman di mata
- **Shadow Tegas**: Box shadow yang karakteristik tanpa mengganggu
- **Typography Bold**: Font Space Grotesk untuk kesan modern
- **Fully Responsive**: Perfect di semua device

### 🚀 Modern Technologies

- **TailwindCSS**: Utility-first CSS framework
- **Font Awesome 6**: Icon set yang lengkap dan modern
- **DataTables**: Tabel interaktif dengan sorting, searching, pagination
- **Chart.js**: Visualisasi data yang interaktif dan menarik
- **SweetAlert2**: Alert dan notifikasi yang modern
- **jQuery**: JavaScript library untuk interaksi

### 📊 Fitur Dashboard

- **Dashboard Overview**: Card statistik dengan data dummy
- **Interactive Charts**: Line, Bar, Pie, Doughnut, Radar, Area charts
- **Data Tables**: Tabel dengan fitur lengkap (sort, search, pagination)
- **User Management**: CRUD operations untuk pengelolaan user
- **Responsive Sidebar**: Navigation yang smooth dan responsive
- **Modern Alerts**: SweetAlert2 dengan custom styling

## 📁 Structure Template

```
neobrutalism/
├── index.html              # Dashboard utama
├── css/
│   └── neobrutalism.css    # Custom CSS styles
├── js/
│   └── neobrutalism.js     # Custom JavaScript
├── pages/
│   ├── tables.html         # Halaman tabel data
│   ├── charts.html         # Halaman charts & analytics
│   └── users.html          # Halaman user management
├── assets/
│   └── vendor/             # Third-party libraries (optional)
└── docs/
    └── README.md           # Dokumentasi lengkap
```

## 🛠️ Installation & Setup

### 1. Download Template

```bash
git clone [repository-url]
cd neobrutalism
```

### 2. Langsung Pakai (Standalone)

Template ini siap pakai tanpa build process. Buka `index.html` di browser:

```bash
# Untuk development lokal
python -m http.server 8000
# atau
php -S localhost:8000
```

### 3. Integrasi dengan Laravel

#### a. Struktur Laravel

```
resources/
├── views/
│   ├── layouts/
│   │   └── admin.blade.php
│   └── admin/
│       ├── dashboard.blade.php
│       ├── tables.blade.php
│       ├── charts.blade.php
│       └── users.blade.php
└── assets/
    ├── css/
    │   └── neobrutalism.css
    └── js/
        └── neobrutalism.js
```

#### b. Layout Blade Template

```php
<!-- resources/views/layouts/admin.blade.php -->
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title') - NeoBrutalism Admin</title>

    <!-- CSS Dependencies -->
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.datatables.net/1.13.6/css/jquery.dataTables.min.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/sweetalert2@11.7.28/dist/sweetalert2.min.css" rel="stylesheet">
    <link href="{{ asset('css/neobrutalism.css') }}" rel="stylesheet">

    @yield('additional_css')
</head>
<body class="@yield('body_class', 'bg-pastel-blue') min-h-screen font-bold">

    @include('admin.partials.sidebar')

    <div class="flex-1 lg:ml-64">
        @include('admin.partials.navbar')

        <main class="p-6">
            @yield('content')
        </main>
    </div>

    <!-- JavaScript Dependencies -->
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
    <script src="https://cdn.datatables.net/1.13.6/js/jquery.dataTables.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11.7.28/dist/sweetalert2.all.min.js"></script>
    <script src="{{ asset('js/neobrutalism.js') }}"></script>

    @yield('additional_js')
</body>
</html>
```

#### c. Routes Laravel

```php
// routes/web.php
Route::prefix('admin')->group(function () {
    Route::get('/', [AdminController::class, 'dashboard'])->name('admin.dashboard');
    Route::get('/tables', [AdminController::class, 'tables'])->name('admin.tables');
    Route::get('/charts', [AdminController::class, 'charts'])->name('admin.charts');
    Route::get('/users', [AdminController::class, 'users'])->name('admin.users');
});
```

#### d. Controller Laravel

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function dashboard()
    {
        return view('admin.dashboard');
    }

    public function tables()
    {
        return view('admin.tables');
    }

    public function charts()
    {
        return view('admin.charts');
    }

    public function users()
    {
        $users = \App\Models\User::all();
        return view('admin.users', compact('users'));
    }
}
```

## 🎨 Customization Guide

### 1. Mengubah Color Palette

Edit file `css/neobrutalism.css`:

```css
:root {
  --primary: #ff6b6b; /* Ubah warna primary */
  --secondary: #4ecdc4; /* Ubah warna secondary */
  --accent: #45b7d1; /* Ubah warna accent */
  /* tambahkan warna custom lainnya */
}
```

### 2. Mengubah Font

```css
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;900&display=swap");

body {
  font-family: "Poppins", sans-serif;
}
```

### 3. Mengubah Shadow Style

```css
:root {
  --shadow-brutal: 12px 12px 0px 0px rgba(0, 0, 0, 1); /* Shadow lebih besar */
  --shadow-brutal-sm: 6px 6px 0px 0px rgba(0, 0, 0, 1); /* Shadow sedang */
  --shadow-brutal-lg: 16px 16px 0px 0px rgba(0, 0, 0, 1); /* Shadow besar */
}
```

### 4. Menambah Animasi Custom

```css
@keyframes customBounce {
  0%,
  20%,
  53%,
  80%,
  100% {
    transform: translate3d(0, 0, 0);
  }
  40%,
  43% {
    transform: translate3d(0, -30px, 0);
  }
  70% {
    transform: translate3d(0, -15px, 0);
  }
}

.custom-animation {
  animation: customBounce 2s infinite;
}
```

## 📊 Chart Configuration

### Custom Chart Colors

```javascript
const brutalistColors = [
  "#FF6B6B", // Primary
  "#4ECDC4", // Secondary
  "#45B7D1", // Accent
  "#FFA726", // Warning
  "#66BB6A", // Success
  "#EF5350", // Danger
];
```

### Chart Options Template

```javascript
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        font: {
          family: "Space Grotesk",
          weight: "bold",
          size: 14,
        },
        color: "#2D3748",
      },
    },
  },
  scales: {
    y: {
      grid: {
        color: "#000000",
        lineWidth: 2,
      },
      ticks: {
        font: {
          family: "Space Grotesk",
          weight: "bold",
        },
      },
    },
  },
};
```

## 🗃️ DataTables Configuration

### Basic Setup

```javascript
$("#dataTable").DataTable({
  pageLength: 10,
  responsive: true,
  language: {
    search: "Cari Data:",
    lengthMenu: "Tampilkan _MENU_ data per halaman",
    info: "Menampilkan _START_ hingga _END_ dari _TOTAL_ data",
  },
  columnDefs: [
    {
      targets: 0, // Column pertama
      render: function (data, type, row) {
        return `<strong>${data}</strong>`;
      },
    },
  ],
});
```

### Custom Styling

```css
.dataTables_wrapper .dataTables_filter input {
  border: 3px solid black !important;
  border-radius: 12px !important;
  box-shadow: 4px 4px 0px 0px rgba(0, 0, 0, 1) !important;
}
```

## 🔔 SweetAlert2 Custom Config

### Base Configuration

```javascript
const SwalConfig = {
  customClass: {
    popup: "swal2-brutal-popup",
    title: "swal2-brutal-title",
    confirmButton: "swal2-brutal-confirm",
    cancelButton: "swal2-brutal-cancel",
  },
  buttonsStyling: false,
};
```

### Usage Example

```javascript
Swal.fire({
  ...SwalConfig,
  icon: "success",
  title: "BERHASIL!",
  text: "Data telah berhasil disimpan.",
  confirmButtonText: "TUTUP",
});
```

## 📱 Responsive Design

Template ini fully responsive dengan breakpoint:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Custom Responsive Classes

```css
@media (max-width: 768px) {
  .card-brutal:hover {
    transform: translateY(-2px); /* Animasi lebih subtle di mobile */
  }
}
```

## 🔧 JavaScript Functions

### Utility Functions

```javascript
// Format number dengan koma
formatNumber(12345); // "12,345"

// Animate counter
animateCounter(element, 1000, 2000); // animate to 1000 in 2s

// Add loading state to button
const removeLoading = addButtonLoading(button, "Processing...");
// Call removeLoading() when done
```

### Navigation Functions

```javascript
// Toggle mobile sidebar
toggleMobileSidebar();

// Close all dropdowns
closeAllDropdowns();

// Update page title
updatePageTitle("New Title");
```

## 🎯 Best Practices

### 1. Performance

- Gunakan CDN untuk library eksternal
- Minify CSS dan JS untuk production
- Optimize gambar dan icons
- Lazy load untuk konten yang tidak critical

### 2. Accessibility

- Gunakan semantic HTML
- Tambahkan ARIA labels
- Pastikan contrast ratio yang baik
- Support keyboard navigation

### 3. SEO

- Gunakan proper heading structure
- Meta tags yang relevan
- Schema markup untuk structured data

### 4. Security

- Sanitize user input
- Implement CSRF protection di Laravel
- Use HTTPS di production
- Regular security updates

## 🚀 Deployment

### 1. Production Checklist

- [ ] Minify CSS dan JS
- [ ] Optimize images
- [ ] Setup proper caching headers
- [ ] Configure GZIP compression
- [ ] Test di berbagai browser
- [ ] Test responsive design
- [ ] Performance audit

### 2. Laravel Deployment

```bash
# Build assets
npm run production

# Cache config
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Deploy
rsync -avz --exclude node_modules ./ user@server:/var/www/html/
```

## 🔄 Updates & Maintenance

### Version History

- **v1.0.0**: Initial release with core features
- **v1.1.0**: Added chart animations and mobile improvements
- **v1.2.0**: Enhanced accessibility and performance

### Roadmap

- [ ] Dark mode support
- [ ] Additional chart types
- [ ] More animation presets
- [ ] Vue.js/React components
- [ ] Advanced DataTables features

## 🤝 Contributing

Kontribusi sangat diterima! Silakan:

1. Fork repository
2. Buat feature branch
3. Commit changes
4. Push ke branch
5. Submit pull request

## 📄 License

Template ini menggunakan MIT License. Bebas digunakan untuk project komersial maupun personal.

## 🙋‍♂️ Support

Untuk pertanyaan atau dukungan:

- **Email**: support@neobrutalism.com
- **GitHub Issues**: [Repository Issues](https://github.com/username/neobrutalism-admin)
- **Documentation**: [Online Docs](https://neobrutalism.github.io/docs)

## 🎉 Conclusion

NeoBrutalism Admin Dashboard memberikan pengalaman yang segar dan modern untuk admin panel. Dengan kombinasi design yang bold namun friendly, performance yang optimal, dan kemudahan customization, template ini siap menjadi alternatif yang menarik untuk template admin yang sudah ada.

**Happy Coding! 🚀**

---

_Made with ❤️ and lots of ☕_
