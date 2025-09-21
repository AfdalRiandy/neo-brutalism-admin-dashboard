# Laravel Integration Guide

## Panduan Lengkap Integrasi NeoBrutalism Admin dengan Laravel

### 📋 Prerequisites

- Laravel 8.x atau lebih baru
- PHP 7.4 atau lebih baru
- Composer
- Node.js & NPM (optional untuk asset compilation)

---

## 🚀 Quick Start

### 1. Install Laravel Project

```bash
composer create-project laravel/laravel neobrutalism-admin
cd neobrutalism-admin
```

### 2. Copy Template Files

```bash
# Copy CSS
cp neobrutalism/css/neobrutalism.css public/css/

# Copy JavaScript
cp neobrutalism/js/neobrutalism.js public/js/

# Copy Pages sebagai referensi
mkdir resources/views/admin
cp neobrutalism/pages/*.html resources/views/admin/
```

---

## 📁 Struktur File Laravel

```
app/
├── Http/Controllers/
│   └── AdminController.php
resources/
├── views/
│   ├── layouts/
│   │   ├── admin.blade.php
│   │   └── guest.blade.php
│   ├── admin/
│   │   ├── dashboard.blade.php
│   │   ├── tables.blade.php
│   │   ├── charts.blade.php
│   │   ├── users.blade.php
│   │   └── partials/
│   │       ├── sidebar.blade.php
│   │       ├── navbar.blade.php
│   │       └── scripts.blade.php
public/
├── css/
│   └── neobrutalism.css
├── js/
│   └── neobrutalism.js
└── assets/
    └── vendor/
routes/
├── web.php
└── admin.php (optional)
```

---

## 🎨 Layout Template

### 1. Master Layout (`resources/views/layouts/admin.blade.php`)

```php
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>@yield('title', 'Dashboard') - {{ config('app.name') }}</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">

    <!-- Font Awesome -->
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">

    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>

    <!-- DataTables CSS -->
    @stack('datatables-css')
    <link href="https://cdn.datatables.net/1.13.6/css/jquery.dataTables.min.css" rel="stylesheet">

    <!-- SweetAlert2 CSS -->
    <link href="https://cdn.jsdelivr.net/npm/sweetalert2@11.7.28/dist/sweetalert2.min.css" rel="stylesheet">

    <!-- Custom NeoBrutalism CSS -->
    <link href="{{ asset('css/neobrutalism.css') }}" rel="stylesheet">

    <!-- Additional CSS -->
    @stack('styles')

    <!-- Tailwind Config -->
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        'primary': '#FF6B6B',
                        'secondary': '#4ECDC4',
                        'accent': '#45B7D1',
                        'warning': '#FFA726',
                        'success': '#66BB6A',
                        'danger': '#EF5350',
                        'dark': '#2D3748',
                        'light': '#F7FAFC',
                        'pastel-pink': '#FFE1E6',
                        'pastel-blue': '#E1F5FE',
                        'pastel-green': '#E8F5E8',
                        'pastel-yellow': '#FFF9C4',
                        'pastel-purple': '#F3E5F5'
                    },
                    boxShadow: {
                        'brutal': '8px 8px 0px 0px rgba(0,0,0,1)',
                        'brutal-sm': '4px 4px 0px 0px rgba(0,0,0,1)',
                        'brutal-lg': '12px 12px 0px 0px rgba(0,0,0,1)',
                    }
                }
            }
        }
    </script>
</head>
<body class="@yield('body_class', 'bg-pastel-blue') min-h-screen font-bold">

    <!-- Main Container -->
    <div class="flex min-h-screen">

        @include('admin.partials.sidebar')

        <!-- Main Content Area -->
        <div class="flex-1 lg:ml-64">

            @include('admin.partials.navbar')

            <!-- Page Content -->
            <main class="p-6">

                @if(session('success'))
                    <div class="bg-success text-white p-4 rounded-lg border-4 border-black shadow-brutal mb-6">
                        <i class="fas fa-check-circle mr-2"></i>
                        {{ session('success') }}
                    </div>
                @endif

                @if(session('error'))
                    <div class="bg-danger text-white p-4 rounded-lg border-4 border-black shadow-brutal mb-6">
                        <i class="fas fa-exclamation-circle mr-2"></i>
                        {{ session('error') }}
                    </div>
                @endif

                @yield('content')

            </main>
        </div>
    </div>

    <!-- Overlay for mobile sidebar -->
    <div id="sidebar-overlay" class="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden hidden"></div>

    @include('admin.partials.scripts')

</body>
</html>
```

### 2. Sidebar Component (`resources/views/admin/partials/sidebar.blade.php`)

```php
<!-- Sidebar -->
<aside id="sidebar" class="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r-4 border-black shadow-brutal transform -translate-x-full lg:translate-x-0 transition-transform duration-300 ease-in-out">
    <div class="flex items-center justify-center h-20 border-b-4 border-black bg-primary">
        <h1 class="text-2xl font-black text-white">{{ config('app.name') }}</h1>
    </div>

    <nav class="mt-8">
        <ul class="space-y-2 px-4">
            <li>
                <a href="{{ route('admin.dashboard') }}" class="sidebar-link flex items-center px-4 py-3 text-black {{ request()->routeIs('admin.dashboard') ? 'bg-pastel-pink border-2 border-black shadow-brutal-sm' : 'hover:bg-pastel-pink border-2 border-transparent hover:border-black hover:shadow-brutal-sm' }} transition-all duration-200 rounded-lg">
                    <i class="fas fa-tachometer-alt mr-3 text-lg"></i>
                    <span class="font-bold">Dashboard</span>
                </a>
            </li>
            <li>
                <a href="{{ route('admin.tables') }}" class="sidebar-link flex items-center px-4 py-3 text-black {{ request()->routeIs('admin.tables') ? 'bg-pastel-green border-2 border-black shadow-brutal-sm' : 'hover:bg-pastel-green border-2 border-transparent hover:border-black hover:shadow-brutal-sm' }} transition-all duration-200 rounded-lg">
                    <i class="fas fa-table mr-3 text-lg"></i>
                    <span class="font-bold">Data Tables</span>
                </a>
            </li>
            <li>
                <a href="{{ route('admin.charts') }}" class="sidebar-link flex items-center px-4 py-3 text-black {{ request()->routeIs('admin.charts') ? 'bg-pastel-yellow border-2 border-black shadow-brutal-sm' : 'hover:bg-pastel-yellow border-2 border-transparent hover:border-black hover:shadow-brutal-sm' }} transition-all duration-200 rounded-lg">
                    <i class="fas fa-chart-bar mr-3 text-lg"></i>
                    <span class="font-bold">Charts</span>
                </a>
            </li>
            <li>
                <a href="{{ route('admin.users') }}" class="sidebar-link flex items-center px-4 py-3 text-black {{ request()->routeIs('admin.users') ? 'bg-pastel-purple border-2 border-black shadow-brutal-sm' : 'hover:bg-pastel-purple border-2 border-transparent hover:border-black hover:shadow-brutal-sm' }} transition-all duration-200 rounded-lg">
                    <i class="fas fa-users mr-3 text-lg"></i>
                    <span class="font-bold">Users</span>
                </a>
            </li>

            @can('admin')
            <li>
                <a href="{{ route('admin.settings') }}" class="sidebar-link flex items-center px-4 py-3 text-black hover:bg-secondary transition-all duration-200 rounded-lg border-2 border-transparent hover:border-black hover:shadow-brutal-sm">
                    <i class="fas fa-cog mr-3 text-lg"></i>
                    <span class="font-bold">Settings</span>
                </a>
            </li>
            @endcan
        </ul>
    </nav>
</aside>
```

### 3. Navbar Component (`resources/views/admin/partials/navbar.blade.php`)

```php
<!-- Top Navbar -->
<header class="bg-white border-b-4 border-black shadow-brutal-sm">
    <div class="px-6 py-4">
        <div class="flex items-center justify-between">

            <!-- Mobile menu button -->
            <button id="mobile-menu-button" class="lg:hidden bg-primary text-white p-2 rounded-lg border-2 border-black shadow-brutal-sm hover:shadow-none transition-all duration-200">
                <i class="fas fa-bars text-lg"></i>
            </button>

            <!-- Search Bar -->
            <div class="hidden md:flex flex-1 max-w-md mx-4">
                <div class="relative w-full">
                    <input type="text" placeholder="Search anything..." class="w-full px-4 py-2 pl-10 border-3 border-black rounded-lg shadow-brutal-sm focus:shadow-none focus:outline-none transition-all duration-200">
                    <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
                </div>
            </div>

            <!-- User Menu -->
            <div class="flex items-center space-x-4">
                <!-- Notifications -->
                <button class="relative bg-warning text-white p-2 rounded-lg border-2 border-black shadow-brutal-sm hover:shadow-none transition-all duration-200">
                    <i class="fas fa-bell text-lg"></i>
                    @if(auth()->user()->unreadNotifications->count() > 0)
                        <span class="absolute -top-2 -right-2 bg-danger text-white text-xs rounded-full h-5 w-5 flex items-center justify-center border-2 border-black">
                            {{ auth()->user()->unreadNotifications->count() }}
                        </span>
                    @endif
                </button>

                <!-- User Profile -->
                <div class="relative">
                    <button id="user-menu-button" class="flex items-center space-x-3 bg-accent text-white px-4 py-2 rounded-lg border-2 border-black shadow-brutal-sm hover:shadow-none transition-all duration-200">
                        <img src="{{ auth()->user()->avatar ?? 'https://via.placeholder.com/32x32/4ECDC4/FFFFFF?text=' . substr(auth()->user()->name, 0, 1) }}" alt="User" class="w-8 h-8 rounded-full border-2 border-black">
                        <span class="font-bold">{{ auth()->user()->name }}</span>
                        <i class="fas fa-chevron-down"></i>
                    </button>

                    <!-- Dropdown Menu -->
                    <div id="user-dropdown" class="hidden absolute right-0 mt-2 w-48 bg-white border-3 border-black rounded-lg shadow-brutal z-50">
                        <a href="{{ route('profile.show') }}" class="block px-4 py-3 text-black hover:bg-pastel-pink border-b-2 border-black transition-colors duration-200">
                            <i class="fas fa-user mr-2"></i>Profile
                        </a>
                        <a href="{{ route('admin.settings') }}" class="block px-4 py-3 text-black hover:bg-pastel-green border-b-2 border-black transition-colors duration-200">
                            <i class="fas fa-cog mr-2"></i>Settings
                        </a>
                        <form method="POST" action="{{ route('logout') }}" class="block">
                            @csrf
                            <button type="submit" class="w-full text-left px-4 py-3 text-black hover:bg-pastel-yellow transition-colors duration-200">
                                <i class="fas fa-sign-out-alt mr-2"></i>Logout
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</header>
```

### 4. Scripts Component (`resources/views/admin/partials/scripts.blade.php`)

```php
<!-- JavaScript Libraries -->
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>

@stack('datatables-js')
<script src="https://cdn.datatables.net/1.13.6/js/jquery.dataTables.min.js"></script>

@stack('charts-js')
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11.7.28/dist/sweetalert2.all.min.js"></script>

<!-- Custom NeoBrutalism JS -->
<script src="{{ asset('js/neobrutalism.js') }}"></script>

<!-- Laravel CSRF Token -->
<script>
    window.Laravel = {
        csrfToken: '{{ csrf_token() }}',
        user: @json(auth()->user()),
        routes: {
            dashboard: '{{ route("admin.dashboard") }}',
            users: '{{ route("admin.users") }}',
            // Add more routes as needed
        }
    };

    // Setup AJAX CSRF token
    $.ajaxSetup({
        headers: {
            'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
        }
    });
</script>

@stack('scripts')
```

---

## 🛣️ Routes Configuration

### 1. Web Routes (`routes/web.php`)

```php
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;

// Guest routes
Route::get('/', function () {
    return view('welcome');
});

// Admin routes (protected by auth middleware)
Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [AdminController::class, 'dashboard'])->name('dashboard');
    Route::get('/tables', [AdminController::class, 'tables'])->name('tables');
    Route::get('/charts', [AdminController::class, 'charts'])->name('charts');

    // User management routes
    Route::resource('users', UserController::class);

    // Settings (admin only)
    Route::middleware(['role:admin'])->group(function () {
        Route::get('/settings', [AdminController::class, 'settings'])->name('settings');
        Route::post('/settings', [AdminController::class, 'updateSettings'])->name('settings.update');
    });
});

// Authentication routes
require __DIR__.'/auth.php';
```

### 2. API Routes (Optional) (`routes/api.php`)

```php
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AdminController;

Route::middleware(['auth:sanctum'])->prefix('admin')->group(function () {

    // Dashboard data
    Route::get('/dashboard-stats', [AdminController::class, 'dashboardStats']);

    // DataTables data
    Route::get('/users-data', [AdminController::class, 'usersData']);
    Route::get('/orders-data', [AdminController::class, 'ordersData']);

    // Chart data
    Route::get('/revenue-chart', [AdminController::class, 'revenueChart']);
    Route::get('/user-analytics', [AdminController::class, 'userAnalytics']);

});
```

---

## 🎛️ Controllers

### 1. Main Admin Controller (`app/Http/Controllers/AdminController.php`)

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Order;
use Carbon\Carbon;

class AdminController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth');
    }

    public function dashboard()
    {
        $stats = [
            'total_users' => User::count(),
            'active_users' => User::where('status', 'active')->count(),
            'total_orders' => Order::count(),
            'monthly_revenue' => Order::whereMonth('created_at', Carbon::now()->month)->sum('amount'),
        ];

        return view('admin.dashboard', compact('stats'));
    }

    public function tables()
    {
        return view('admin.tables');
    }

    public function charts()
    {
        // Chart data
        $revenueData = Order::selectRaw('MONTH(created_at) as month, SUM(amount) as total')
            ->whereYear('created_at', Carbon::now()->year)
            ->groupBy('month')
            ->pluck('total', 'month')
            ->toArray();

        $userGrowth = User::selectRaw('DATE(created_at) as date, COUNT(*) as count')
            ->where('created_at', '>=', Carbon::now()->subDays(30))
            ->groupBy('date')
            ->pluck('count', 'date')
            ->toArray();

        return view('admin.charts', compact('revenueData', 'userGrowth'));
    }

    public function users()
    {
        $users = User::with('roles')->paginate(12);

        return view('admin.users', compact('users'));
    }
}
```

### 2. API Controller untuk Data (`app/Http/Controllers/Api/AdminController.php`)

```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Order;
use Carbon\Carbon;

class AdminController extends Controller
{
    public function dashboardStats()
    {
        return response()->json([
            'total_users' => User::count(),
            'active_users' => User::where('status', 'active')->count(),
            'new_users_this_month' => User::whereMonth('created_at', Carbon::now()->month)->count(),
            'total_revenue' => Order::sum('amount'),
            'monthly_revenue' => Order::whereMonth('created_at', Carbon::now()->month)->sum('amount'),
            'total_orders' => Order::count(),
            'pending_orders' => Order::where('status', 'pending')->count(),
        ]);
    }

    public function usersData(Request $request)
    {
        $query = User::query();

        // DataTables search
        if ($request->has('search') && $request->search['value']) {
            $search = $request->search['value'];
            $query->where(function($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        $totalData = User::count();
        $totalFiltered = $query->count();

        // DataTables pagination
        $users = $query->skip($request->start)
                      ->take($request->length)
                      ->get();

        $data = $users->map(function($user) {
            return [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->roles->first()->name ?? 'User',
                'status' => $user->status,
                'created_at' => $user->created_at->format('Y-m-d'),
                'actions' => view('admin.partials.user-actions', compact('user'))->render()
            ];
        });

        return response()->json([
            'draw' => intval($request->draw),
            'recordsTotal' => $totalData,
            'recordsFiltered' => $totalFiltered,
            'data' => $data
        ]);
    }

    public function revenueChart()
    {
        $data = Order::selectRaw('MONTH(created_at) as month, SUM(amount) as total')
            ->whereYear('created_at', Carbon::now()->year)
            ->groupBy('month')
            ->orderBy('month')
            ->get()
            ->map(function($item) {
                return [
                    'month' => Carbon::create()->month($item->month)->format('M'),
                    'total' => $item->total
                ];
            });

        return response()->json($data);
    }
}
```

---

## 📊 Blade Views

### 1. Dashboard (`resources/views/admin/dashboard.blade.php`)

```php
@extends('layouts.admin')

@section('title', 'Dashboard')

@section('content')
<!-- Page Header -->
<div class="mb-8">
    <h1 class="text-4xl font-black text-dark mb-2">Dashboard Overview</h1>
    <p class="text-gray-600 font-bold">Welcome back, {{ auth()->user()->name }}! Here's what's happening.</p>
</div>

<!-- Stats Cards -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

    <!-- Total Users Card -->
    <div class="bg-white p-6 rounded-lg border-4 border-black shadow-brutal hover:shadow-brutal-lg transition-all duration-300 hover:-translate-y-2">
        <div class="flex items-center justify-between">
            <div>
                <p class="text-sm font-bold text-gray-600 uppercase">Total Users</p>
                <p class="text-3xl font-black text-dark">{{ number_format($stats['total_users']) }}</p>
                <p class="text-sm text-success font-bold">
                    <i class="fas fa-arrow-up mr-1"></i>
                    Active system
                </p>
            </div>
            <div class="bg-primary p-4 rounded-lg border-3 border-black">
                <i class="fas fa-users text-2xl text-white"></i>
            </div>
        </div>
    </div>

    <!-- Revenue Card -->
    <div class="bg-white p-6 rounded-lg border-4 border-black shadow-brutal hover:shadow-brutal-lg transition-all duration-300 hover:-translate-y-2">
        <div class="flex items-center justify-between">
            <div>
                <p class="text-sm font-bold text-gray-600 uppercase">Monthly Revenue</p>
                <p class="text-3xl font-black text-dark">${{ number_format($stats['monthly_revenue'], 2) }}</p>
                <p class="text-sm text-success font-bold">
                    <i class="fas fa-arrow-up mr-1"></i>
                    This month
                </p>
            </div>
            <div class="bg-secondary p-4 rounded-lg border-3 border-black">
                <i class="fas fa-dollar-sign text-2xl text-white"></i>
            </div>
        </div>
    </div>

    <!-- Orders Card -->
    <div class="bg-white p-6 rounded-lg border-4 border-black shadow-brutal hover:shadow-brutal-lg transition-all duration-300 hover:-translate-y-2">
        <div class="flex items-center justify-between">
            <div>
                <p class="text-sm font-bold text-gray-600 uppercase">Total Orders</p>
                <p class="text-3xl font-black text-dark">{{ number_format($stats['total_orders']) }}</p>
                <p class="text-sm text-primary font-bold">
                    <i class="fas fa-shopping-cart mr-1"></i>
                    All time
                </p>
            </div>
            <div class="bg-warning p-4 rounded-lg border-3 border-black">
                <i class="fas fa-shopping-cart text-2xl text-white"></i>
            </div>
        </div>
    </div>

    <!-- Active Users Card -->
    <div class="bg-white p-6 rounded-lg border-4 border-black shadow-brutal hover:shadow-brutal-lg transition-all duration-300 hover:-translate-y-2">
        <div class="flex items-center justify-between">
            <div>
                <p class="text-sm font-bold text-gray-600 uppercase">Active Users</p>
                <p class="text-3xl font-black text-dark">{{ number_format($stats['active_users']) }}</p>
                <p class="text-sm text-success font-bold">
                    <i class="fas fa-user-check mr-1"></i>
                    Online now
                </p>
            </div>
            <div class="bg-accent p-4 rounded-lg border-3 border-black">
                <i class="fas fa-chart-line text-2xl text-white"></i>
            </div>
        </div>
    </div>
</div>

<!-- Charts Section -->
<div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

    <!-- Revenue Chart -->
    <div class="bg-white p-6 rounded-lg border-4 border-black shadow-brutal">
        <h3 class="text-2xl font-black text-dark mb-4">Revenue Overview</h3>
        <canvas id="revenueChart" width="400" height="200"></canvas>
    </div>

    <!-- User Analytics Chart -->
    <div class="bg-white p-6 rounded-lg border-4 border-black shadow-brutal">
        <h3 class="text-2xl font-black text-dark mb-4">User Analytics</h3>
        <canvas id="userChart" width="400" height="200"></canvas>
    </div>
</div>

<!-- Quick Actions -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    <a href="{{ route('admin.users') }}" class="bg-primary text-white py-4 px-6 rounded-lg border-4 border-black shadow-brutal hover:shadow-brutal-lg font-black text-lg transition-all duration-300 hover:-translate-y-2 text-center">
        <i class="fas fa-users mr-2"></i>
        MANAGE USERS
    </a>

    <a href="{{ route('admin.charts') }}" class="bg-secondary text-white py-4 px-6 rounded-lg border-4 border-black shadow-brutal hover:shadow-brutal-lg font-black text-lg transition-all duration-300 hover:-translate-y-2 text-center">
        <i class="fas fa-chart-bar mr-2"></i>
        VIEW ANALYTICS
    </a>

    <a href="{{ route('admin.tables') }}" class="bg-warning text-white py-4 px-6 rounded-lg border-4 border-black shadow-brutal hover:shadow-brutal-lg font-black text-lg transition-all duration-300 hover:-translate-y-2 text-center">
        <i class="fas fa-table mr-2"></i>
        DATA TABLES
    </a>
</div>

@endsection

@push('scripts')
<script>
$(document).ready(function() {
    // Sample chart initialization
    // You can load real data via AJAX here

    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart').getContext('2d');
    new Chart(revenueCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Revenue ($)',
                data: [12000, 19000, 15000, 25000, 22000, 30000],
                borderColor: '#FF6B6B',
                backgroundColor: 'rgba(255, 107, 107, 0.1)',
                borderWidth: 4,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
});
</script>
@endpush
```

---

## 🔧 Advanced Features

### 1. Real-time Notifications

```php
// Install Laravel WebSockets
composer require pusher/pusher-php-server
```

### 2. Export Functionality

```php
// Install Laravel Excel
composer require maatwebsite/excel

// Export controller method
public function exportUsers()
{
    return Excel::download(new UsersExport, 'users.xlsx');
}
```

### 3. Role & Permissions

```php
// Install Spatie Permission
composer require spatie/laravel-permission
```

---

## ⚡ Performance Optimization

### 1. Asset Compilation

```bash
# Install Laravel Mix
npm install
npm run dev

# For production
npm run production
```

### 2. Caching

```php
// Config cache
php artisan config:cache

// Route cache
php artisan route:cache

// View cache
php artisan view:cache
```

### 3. Database Optimization

```php
// Add indexes to migrations
$table->index(['status', 'created_at']);
$table->index('email');
```

---

## 🚀 Deployment

### 1. Environment Setup

```bash
# Copy environment file
cp .env.example .env

# Generate app key
php artisan key:generate

# Run migrations
php artisan migrate

# Seed database
php artisan db:seed
```

### 2. Web Server Configuration

#### Apache (.htaccess)

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteRule ^(.*)$ public/$1 [L]
</IfModule>
```

#### Nginx

```nginx
location / {
    try_files $uri $uri/ /index.php?$query_string;
}
```

---

## 🔍 Testing

### 1. Feature Tests

```php
<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;

class AdminDashboardTest extends TestCase
{
    public function test_admin_can_access_dashboard()
    {
        $admin = User::factory()->create();

        $response = $this->actingAs($admin)
                         ->get('/admin');

        $response->assertStatus(200);
        $response->assertSee('Dashboard Overview');
    }
}
```

### 2. Browser Tests

```php
<?php

namespace Tests\Browser;

use Laravel\Dusk\Browser;
use Tests\DuskTestCase;

class AdminDashboardTest extends DuskTestCase
{
    public function test_sidebar_navigation()
    {
        $this->browse(function (Browser $browser) {
            $browser->visit('/admin')
                    ->click('@tables-link')
                    ->assertPathIs('/admin/tables')
                    ->assertSee('Data Tables');
        });
    }
}
```

---

## 📚 Additional Resources

- [Laravel Documentation](https://laravel.com/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Chart.js Documentation](https://www.chartjs.org/docs/)
- [DataTables Documentation](https://datatables.net/manual/)
- [SweetAlert2 Documentation](https://sweetalert2.github.io/)

---

**Happy Coding with Laravel & NeoBrutalism! 🚀**
