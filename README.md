# ShopHub - Modern E-Commerce Website

A fully-featured, responsive e-commerce platform built with modern web technologies. Perfect for online retailers looking for a scalable, user-friendly shopping experience.

## 🎯 Features

### For Customers
- ✨ **Beautiful Homepage** with hero banner and featured products
- 🛍️ **Product Catalog** with filtering by category
- 🔍 **Product Details** with images, descriptions, and customer reviews
- 🛒 **Shopping Cart** with real-time calculations
- 🔐 **User Authentication** (Register/Login)
- 📝 **Order Management** with order history tracking
- ⭐ **Product Reviews** with star ratings
- 📱 **Fully Responsive** design for all devices
- 🎨 **Dark Mode Support** for comfortable browsing

### For Administrators
- 📊 **Dashboard** with key metrics and statistics
- 📦 **Product Management** (Create, Read, Update, Delete)
- 📋 **Order Management** with status tracking
- 👥 **User Management**
- 📈 **Sales Analytics** and reporting
- 🔒 **Secure Admin Panel** with authentication

### Technical Features
- ⚡ **Fast Loading** with optimized assets
- 🔒 **Secure** with password hashing and sessions
- 💾 **Database** using SQLite for reliability
- 📱 **Mobile-First** responsive design
- ♿ **Accessible** with WCAG compliance
- 🎯 **SEO Ready** with proper markup

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Windows, macOS, or Linux

### Installation

1. **Clone the repository**
```bash
cd my-website
```

2. **Install dependencies**
```bash
npm install
```

3. **Initialize the database**
```bash
npm run initdb
```

4. **Start the server**
```bash
npm start
```

The application will be available at `http://localhost:3000`

### Development

For development with auto-reload:
```bash
npm run dev
```

## 📁 Project Structure

```
my-website/
├── public/
│   ├── index.html              # Main storefront page
│   ├── admin.html              # Admin dashboard
│   ├── css/
│   │   ├── styles.css          # Main styles
│   │   ├── responsive.css      # Responsive design
│   │   └── admin.css           # Admin styles
│   ├── js/
│   │   ├── main.js             # Main application logic
│   │   └── admin.js            # Admin functionality
│   └── images/
│       └── products/           # Product images
├── src/
│   ├── routes/
│   │   ├── products.js         # Product API endpoints
│   │   ├── users.js            # User authentication
│   │   ├── orders.js           # Order management
│   │   └── admin.js            # Admin endpoints
│   ├── middleware/             # Express middleware
│   └── models/                 # Data models
├── database/
│   ├── init.js                 # Database initialization
│   ├── connection.js           # Database connection
│   └── ecommerce.db            # SQLite database
├── package.json                # Dependencies
├── server.js                   # Express server
├── .env                        # Environment variables
└── README.md                   # Documentation
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```
PORT=3000
NODE_ENV=development
SESSION_SECRET=your-secret-key-change-in-production
DATABASE_PATH=./database/ecommerce.db
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

**Important**: Change the `SESSION_SECRET` in production!

## 💻 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `GET /api/products/categories/list` - Get categories

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `POST /api/users/logout` - User logout
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/reviews` - Add product review

### Orders
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get order details
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order status (Admin)

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/products` - Get all products (Admin)
- `POST /api/admin/products` - Add product (Admin)
- `PUT /api/admin/products/:id` - Update product (Admin)
- `DELETE /api/admin/products/:id` - Delete product (Admin)
- `GET /api/admin/orders` - Get all orders (Admin)

## 🎨 Customization

### Colors
Edit the CSS variables in `public/css/styles.css`:

```css
:root {
  --primary-color: #ff6b6b;      /* Main brand color */
  --secondary-color: #4ecdc4;    /* Accent color */
  --dark-color: #2c3e50;         /* Dark backgrounds */
  --light-color: #ecf0f1;        /* Light backgrounds */
  /* ... more variables */
}
```

### Branding
- Update store name in `public/index.html` and `public/admin.html`
- Replace colors and fonts to match your brand
- Update footer information and social links
- Add your logo and product images in `public/images/`

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 769px to 1024px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🔐 Security Features

- ✅ Password hashing with bcryptjs
- ✅ Session-based authentication
- ✅ CORS protection
- ✅ Helmet security headers
- ✅ SQL injection prevention
- ✅ XSS protection

## 🚢 Deployment

### Heroku
```bash
heroku create my-website
heroku config:set SESSION_SECRET=your-secret-key
git push heroku main
```

### Docker
```dockerfile
FROM node:16
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

### Traditional Hosting
1. Install Node.js on your server
2. Clone the repository
3. Run `npm install`
4. Run `npm run initdb`
5. Use a process manager like PM2:
   ```bash
   pm2 start server.js
   ```
6. Set up a reverse proxy (nginx/Apache)
7. Enable HTTPS/SSL

## 🧪 Testing

```bash
# Run tests (if tests are added)
npm test
```

## 📊 Sample Data

The database is automatically populated with 6 sample products:
1. Premium Wireless Headphones - $199.99
2. Smart Watch Pro - $299.99
3. Organic Coffee Beans - $19.99
4. Yoga Mat Premium - $49.99
5. 4K Webcam - $149.99
6. Portable SSD 1TB - $129.99

### Demo Accounts
- Admin: username: `admin`, password: `admin123`

## 🐛 Troubleshooting

### Database Error
If you get database errors, reinitialize:
```bash
rm database/ecommerce.db
npm run initdb
```

### Port Already in Use
```bash
# Linux/Mac
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Dependencies Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📈 Performance Tips

1. **Optimize Images**: Compress product images before uploading
2. **Caching**: Enable browser caching for static assets
3. **Database**: Add indexes to frequently queried columns
4. **CDN**: Serve static assets from a CDN
5. **Minification**: Minify CSS and JavaScript in production

## 🔄 Future Enhancements

- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Email notifications
- [ ] Advanced search with filters
- [ ] Wishlist functionality
- [ ] Customer reviews and ratings
- [ ] Inventory tracking
- [ ] Multi-language support
- [ ] Analytics dashboard
- [ ] Social login (Google, Facebook)
- [ ] Mobile app (React Native)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests.

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review API documentation
3. Contact support@shophub.com

## 🎓 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [SQLite Documentation](https://www.sqlite.org/docs.html)
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Grid & Flexbox Guide](https://www.w3schools.com/)

---

**Built with ❤️ for e-commerce excellence**

Last updated: May 2024
