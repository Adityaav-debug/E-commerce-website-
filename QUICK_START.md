# 🚀 QUICK START GUIDE - E-Commerce Website

## ⚠️ IMPORTANT: Node.js Installation Required

Your system doesn't have Node.js installed yet. Follow these steps to get started:

## Step 1: Install Node.js

1. **Download Node.js**:
   - Visit: https://nodejs.org/
   - Download the **LTS (Long Term Support)** version for Windows
   - Current recommended version: 18.x or 20.x

2. **Install Node.js**:
   - Run the downloaded installer
   - Follow the installation wizard
   - ✅ Make sure to check "Add to PATH" option
   - Click "Install"

3. **Verify Installation**:
   - Open a **NEW** Command Prompt or PowerShell window
   - Run: `node --version`
   - Run: `npm --version`
   - You should see version numbers

## Step 2: Install MongoDB

Choose ONE of these options:

### Option A: MongoDB Atlas (Cloud - Recommended for Beginners)
1. Go to: https://www.mongodb.com/cloud/atlas
2. Sign up for a FREE account
3. Create a new cluster (free tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Update `.env` file with your connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
   ```

### Option B: Local MongoDB Installation
1. Download: https://www.mongodb.com/try/download/community
2. Install MongoDB Community Edition
3. Start MongoDB service
4. Keep the default `.env` configuration:
   ```
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   ```

## Step 3: Install Project Dependencies

Open Command Prompt or PowerShell in the project folder and run:

```bash
npm install
```

This will install all required packages (Express, MongoDB, etc.)

## Step 4: Seed the Database

Populate the database with sample products:

```bash
npm run seed
```

Expected output:
```
✅ Connected to MongoDB
🗑️  Cleared existing products
✅ Successfully seeded database with 12 products
```

## Step 5: Start the Server

```bash
npm start
```

Expected output:
```
🚀 Server running on http://localhost:3000
📦 MongoDB URI: mongodb://localhost:27017/ecommerce
✅ Connected to MongoDB
```

## Step 6: Open the Website

Open your browser and go to:
```
http://localhost:3000
```

## 🎯 What You Can Do

Once the server is running, you can:

✅ **Browse Products** - View all products in the catalog
✅ **Search Products** - Search by name, description, or category
✅ **Filter by Category** - Electronics, Apparel, Latest, Popular
✅ **Add to Cart** - Click "Add to Cart" on any product
✅ **View Cart** - Click "Cart" button to see your items
✅ **Manage Wishlist** - Click heart icons to save favorites
✅ **Navigate** - Use Home, Shop, Categories, About links

## 🐛 Troubleshooting

### "npm is not recognized"
- Node.js is not installed or not in PATH
- Install Node.js from https://nodejs.org/
- Restart your terminal after installation

### "MongoDB connection error"
- If using local MongoDB: Make sure MongoDB service is running
- If using Atlas: Check your connection string in `.env`
- Verify your internet connection (for Atlas)

### "Port 3000 already in use"
- Change the port in `.env` file:
  ```
  PORT=3001
  ```
- Or stop the process using port 3000

### Products not showing
- Make sure you ran `npm run seed`
- Check that the server is running
- Open browser console (F12) to check for errors

## 📚 Project Features

### Frontend Features:
- Modern, elegant design with gradient backgrounds
- Smooth animations and transitions
- Responsive layout for all devices
- Real-time cart updates
- Product search and filtering
- Wishlist functionality

### Backend Features:
- RESTful API with Express.js
- MongoDB database integration
- Product management
- Shopping cart system
- User-specific data (cart per user)
- Search functionality across products

### Database:
- 12 sample products (Electronics & Apparel)
- Product categories: Electronics, Apparel
- Cart management per user
- Wishlist system

## 🎨 Customization

### Change Your Name
1. Open `script.js`
2. Line 3: Change `const USER_ID = 'aditya@example.com';`
3. The name "Aditya" is already set in the navigation

### Add More Products
1. Edit `seed.js`
2. Add products to the `products` array
3. Run `npm run seed` again

### Change Colors
Edit `style.css` and modify CSS variables:
```css
:root {
    --primary-blue: #3B5998;
    --purple: #7C3AED;
    --pink: #EC4899;
}
```

## 📞 Need Help?

If you encounter any issues:
1. Check the troubleshooting section above
2. Make sure Node.js and MongoDB are properly installed
3. Verify all dependencies are installed (`npm install`)
4. Check the browser console for errors (F12)

## 🎉 You're All Set!

Once you complete these steps, you'll have a fully functional e-commerce website with:
- Beautiful frontend design
- Working backend API
- MongoDB database
- Shopping cart
- Product search
- Category filtering
- Wishlist system

**Happy coding! 🚀**
