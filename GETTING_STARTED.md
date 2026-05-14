# Getting Started Guide - ShopHub E-Commerce Platform

## 🎯 First Steps

### 1. Install Dependencies
Open your terminal and run:
```bash
npm install
```

### 2. Initialize Database
This creates the SQLite database with sample products:
```bash
npm run initdb
```

### 3. Start the Server
```bash
npm start
```

Visit: http://localhost:3000

## 📝 Default Credentials

### Customer Account
- Create a new account via the "Register" button on the homepage
- Test the shopping cart and checkout flow

### Admin Panel
- Username: `admin`
- Password: `admin123`
- Access: http://localhost:3000/admin.html

## 🛍️ Testing the Store

### As a Customer:
1. Browse products by category
2. Click on a product to see details
3. Add items to cart
4. Register/Login to your account
5. Complete checkout with shipping address
6. Write product reviews

### As an Admin:
1. View dashboard statistics
2. Add new products
3. Edit product information
4. Manage inventory (stock levels)
5. Update order statuses
6. Monitor sales performance

## 📦 Project Features Included

✅ **Homepage** - Hero banner with featured products
✅ **Product Catalog** - Browse and filter by category
✅ **Shopping Cart** - Add/remove items, real-time calculations
✅ **User Accounts** - Register and login functionality
✅ **Checkout** - Order placement with shipping address
✅ **Reviews** - Add star ratings and comments
✅ **Admin Dashboard** - Full store management
✅ **Responsive Design** - Works on mobile, tablet, desktop
✅ **Dark Mode** - Automatic dark theme support
✅ **Performance** - Fast loading with optimized assets

## 🎨 Customization

### Change Store Name
1. Open `public/index.html`
2. Find "ShopHub" in the navbar
3. Replace with your store name
4. Also update in `public/admin.html`

### Change Colors
Edit variables in `public/css/styles.css`:
```css
--primary-color: #ff6b6b;      /* Main brand color */
--secondary-color: #4ecdc4;    /* Accent color */
```

### Add Product Images
1. Place images in `public/images/products/`
2. In admin panel, add image URL when creating product
3. Or use image upload endpoint (currently accepts URLs)

### Update Footer
- Footer content is in `public/index.html`
- Update company info, links, and social media

## 🚀 Deployment

### Local Network Access
If you want to access from another computer:
```bash
npm start
```
Then visit: `http://your-computer-ip:3000`

### Deploy to Production
See README.md for deployment options:
- Heroku
- Docker
- Traditional hosting

## 🛠️ Development Tips

### Hot Reload for Development
```bash
npm run dev
```
(Requires nodemon - already in package.json)

### View Database
Use SQLite browser to view data:
```bash
sqlite3 database/ecommerce.db
.tables
SELECT * FROM products;
```

### Check Server Logs
Monitor the terminal where server is running for:
- API request logs
- Error messages
- Database operations

## 🐛 Quick Troubleshooting

### Issue: "Cannot find module 'express'"
```bash
npm install
```

### Issue: "Port 3000 already in use"
Change in `server.js` or `.env`:
```
PORT=3001
```

### Issue: "Database locked"
```bash
rm database/ecommerce.db
npm run initdb
```

### Issue: Login not working
Check console for error messages and ensure database is initialized.

## 📱 Mobile Testing

Open DevTools in browser:
- Chrome/Edge: F12
- Firefox: F12
- Safari: Cmd+Option+I

Toggle device toolbar to test responsive design.

## 🔐 Security Notes

### Before Going Live:

1. **Change Admin Password**
   - Login as admin and update password

2. **Change Session Secret**
   - Edit `.env` file
   - Set a random string for `SESSION_SECRET`

3. **Enable HTTPS**
   - Get SSL certificate
   - Configure in production server

4. **Set NODE_ENV**
   - Change to `production` in `.env`

5. **Secure Database**
   - Add backups
   - Restrict file permissions

## 📚 File Locations

- **Frontend**: `public/` folder
- **Backend**: `src/` folder  
- **Database**: `database/` folder
- **Config**: `.env` file
- **Server**: `server.js`

## 🎓 Next Steps

1. ✅ Run the application
2. ✅ Test as customer and admin
3. ✅ Customize colors and content
4. ✅ Add your products
5. ✅ Deploy to live server

## 💡 Tips for Success

- Keep database backups
- Monitor order status updates
- Update product inventory regularly
- Review customer feedback and ratings
- Test thoroughly before deployment

## 📞 Need Help?

1. Check the README.md file
2. Review console error messages
3. Check browser DevTools (F12)
4. Verify .env configuration
5. Ensure database is initialized

---

**You're all set! Start building your online store today! 🚀**

Questions? Check README.md or visit the project repository.
