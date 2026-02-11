# 🛍️ Modern E-Commerce Platform

A comprehensive, full-featured e-commerce application built with React 19, Vite, and Tailwind CSS. Experience seamless online shopping with modern UI, advanced features, and excellent performance.

## ✨ Features

### 🛍️ Customer Features
- **Product Browsing**: Browse products by categories with advanced filtering
- **Product Details**: Detailed product information with images and specifications
- **Shopping Cart**: Add/remove items with real-time cart updates
- **Wishlist/Favorites**: Save favorite products for later
- **User Authentication**: Secure login and registration system
- **User Profile**: Manage personal information and preferences
- **Order History**: Track and view recent orders
- **Product Reviews**: Rate and review purchased products
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### 👨‍💼 Admin Features
- **Admin Dashboard**: Comprehensive analytics and management interface
- **Product Management**: Add, edit, and delete products
- **Order Management**: View and manage customer orders
- **User Management**: Oversee customer accounts and permissions
- **Settings**: Configure store settings and preferences
- **Analytics**: Track sales, visitors, and performance metrics

### 🎨 UI/UX Features
- **Modern Design**: Clean, professional interface using Tailwind CSS
- **Smooth Animations**: Engaging micro-interactions with Framer Motion
- **Lazy Loading**: Optimized performance with code splitting
- **Loading States**: Professional loading indicators
- **Error Handling**: Graceful error pages and user feedback
- **Search & Filter**: Advanced product search and filtering options

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite 7
- **Styling**: Tailwind CSS 4 (Alpha)
- **Routing**: React Router DOM 7
- **Icons**: Heroicons React
- **Animations**: Framer Motion 12
- **Build Tool**: Vite
- **Code Quality**: ESLint

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/e-commerce.git
   cd e-commerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
e-commerce/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable components
│   │   ├── Footer/        # Footer component
│   │   ├── LoadingSpinner/ # Loading indicator
│   │   ├── Navbar/        # Navigation component
│   │   ├── ProductCard/   # Product display card
│   │   └── Products/      # Product listing components
│   ├── contexts/          # React context providers
│   ├── pages/             # Page components
│   │   ├── About/         # About page
│   │   ├── Admin/         # Admin panel pages
│   │   │   ├── AdminDashboard
│   │   │   ├── AdminOrders
│   │   │   ├── AdminProducts
│   │   │   ├── AdminSettings
│   │   │   └── AdminUsers
│   │   ├── Auth/          # Authentication pages
│   │   │   ├── SignIn
│   │   │   └── SignUp
│   │   ├── Cart/          # Shopping cart page
│   │   ├── Contact/       # Contact page
│   │   ├── Error404/      # 404 error page
│   │   ├── Favorites/     # Wishlist page
│   │   ├── Home/          # Home page
│   │   ├── ProductDetail/  # Product details page
│   │   ├── Products/      # Product listing page
│   │   ├── Profile/       # User profile page
│   │   ├── AddProduct/    # Add product page
│   │   └── RecentOrders/  # Order history page
│   ├── utils/             # Utility functions
│   ├── assets/            # Static assets (images, etc.)
│   ├── App.jsx            # Main app component
│   ├── App.css            # App-specific styles
│   ├── index.css          # Global styles
│   └── main.jsx           # App entry point
├── .gitignore             # Git ignore file
├── README.md              # Project documentation
├── package.json           # Project dependencies
└── vite.config.js         # Vite configuration
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Environment Variables

Create a `.env.local` file in the root directory:

```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=E-Commerce Platform
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_key
VITE_UPLOAD_URL=http://localhost:3000/uploads
```

## 🎨 Customization

### Adding New Pages
1. Create a new component in `src/pages/`
2. Add lazy import in `src/App.jsx`
3. Add route in the `<Routes>` component
4. Update navigation if needed

### Theme Customization
- Modify colors in `src/index.css`
- Update CSS variables for consistent theming
- Customize Tailwind configuration

### Adding New Components
- Create reusable components in `src/components/`
- Follow existing naming conventions
- Use Tailwind CSS classes for styling
- Add Framer Motion for animations

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

### Deploy to Netlify
1. Connect your repository to Netlify
2. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### Environment Variables for Production
Set these in your deployment platform:
- `VITE_API_URL` - Your production API endpoint
- `VITE_STRIPE_PUBLIC_KEY` - Your Stripe public key
- `VITE_UPLOAD_URL` - Your file upload endpoint

## 🎯 Features Overview

### Customer Experience
- **Product Discovery**: Advanced search, filtering, and categorization
- **Shopping Experience**: Intuitive cart and checkout process
- **Account Management**: User profiles and order tracking
- **Mobile Optimized**: Responsive design for all devices

### Admin Experience
- **Dashboard Analytics**: Sales, visitors, and performance metrics
- **Inventory Management**: Easy product and category management
- **Order Processing**: Efficient order fulfillment workflow
- **Customer Service**: User management and support tools

### Technical Features
- **Code Splitting**: Lazy loading for optimal performance
- **SEO Friendly**: Proper meta tags and semantic HTML
- **Accessibility**: WCAG compliant design patterns
- **Security**: Protected routes and input validation

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Guidelines
- Follow existing code style
- Use semantic HTML5 elements
- Write clean, readable components
- Test on multiple screen sizes
- Document new features

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - The JavaScript library for building user interfaces
- [Vite](https://vitejs.dev/) - Next generation frontend tooling
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Production-ready motion library
- [Heroicons](https://heroicons.com/) - Beautiful hand-crafted SVG icons

## 📞 Support

If you have any questions or need support, please:
- Open an issue on GitHub
- Contact the development team
- Check the documentation

## 🌟 Show Your Support

If you like this project, please give it a ⭐ on GitHub!

---

**Built with ❤️ for the e-commerce community**
