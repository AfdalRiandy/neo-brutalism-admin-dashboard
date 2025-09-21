# NeoBrutalism Admin Dashboard

A modern admin dashboard with NeoBrutalism design system built with Tailwind CSS.

## Features

- **NeoBrutalism Design**: Bold colors, thick borders, and brutal shadows
- **Chart.js Integration**: Revenue overview and user analytics charts
- **DataTables**: Enhanced table with custom styling
- **Authentication Pages**: Login, register, forgot password, and 404 pages
- **Production Ready**: Local Tailwind CSS build process

## File Structure

```
neobrutalism/
├── index.html              # Main dashboard
├── login.html              # Login page
├── register.html           # Registration page
├── 404.html                # 404 error page
├── forgot-password.html    # Password reset page
├── css/
│   ├── main.css            # Source CSS with Tailwind directives
│   └── neobrutalism.css    # Legacy CSS (deprecated)
├── dist/
│   └── output.css          # Production CSS (minified)
├── js/
│   └── neobrutalism.js     # JavaScript functionality
├── package.json            # Node.js dependencies
├── tailwind.config.js      # Tailwind configuration
└── postcss.config.js       # PostCSS configuration
```

## Development Setup

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Development Mode** (with file watching)

   ```bash
   npm run dev
   ```

3. **Production Build**
   ```bash
   npm run build
   ```

## Usage

### Development

- Run `npm run dev` to start development mode with file watching
- Edit CSS in `css/main.css`
- Changes will automatically compile to `dist/output.css`

### Production

- Run `npm run build` to create minified production CSS
- Upload the entire folder to your web server
- All HTML files are configured to use `dist/output.css`

## Dependencies

### Runtime Dependencies

- **Chart.js**: Data visualization
- **DataTables**: Enhanced table functionality
- **SweetAlert2**: Beautiful alerts and modals
- **Font Awesome**: Icon library

### Development Dependencies

- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixes

## Color Palette

The NeoBrutalism theme uses a custom color palette:

- **Primary**: Yellow (#FBBF24, #F59E0B)
- **Secondary**: Pink (#EC4899, #DB2777)
- **Success**: Green (#10B981, #059669)
- **Warning**: Orange (#F97316, #EA580C)
- **Error**: Red (#EF4444, #DC2626)
- **Info**: Blue (#3B82F6, #2563EB)

## Custom Features

### NeoBrutalism Components

- Thick borders (4-8px)
- Bold shadows
- High contrast colors
- Sharp corners (no border radius)

### Enhanced DataTables

- Custom pagination styling
- NeoBrutalism button design
- Improved search functionality

### Chart.js Integration

- Realistic seasonal data
- Custom tooltips
- Responsive design
- NeoBrutalism color scheme

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- Minified CSS: ~32KB
- No external Tailwind CDN dependency
- Optimized for production use
- CSS purging enabled for smaller bundle size

## Testing

1. Start XAMPP server
2. Place project in `htdocs/neobrutalism`
3. Visit `http://localhost/neobrutalism`
4. Test all pages:
   - Main dashboard: `index.html`
   - Authentication: `login.html`, `register.html`
   - Error pages: `404.html`, `forgot-password.html`

## License

This project is open source and available under the MIT License.
