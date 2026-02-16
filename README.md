# E-Commerce Website - Full Stack Application

A beautiful, elegant full-stack e-commerce website with **Node.js backend**, **MongoDB database**, and modern frontend design.

## 🚀 Features

### Frontend
✨ **Modern Design**
- Beautiful gradient background (blue to purple/pink)
- Clean, professional navigation bar
- Stunning hero section with product showcase
- Responsive product cards with hover effects

🎨 **Premium Aesthetics**
- Inter font family for modern typography
- Smooth animations and transitions
- Glassmorphism effects
- Floating product animations
- Star ratings and reviews

### Backend
🔧 **Full API Integration**
- RESTful API with Express.js
- MongoDB database for data persistence
- Product management
- Shopping cart functionality
- Wishlist system
- Search functionality

🛒 **Interactive Features**
- Real-time cart updates
- Product search across name, description, and category
- Category filtering (Electronics, Apparel)
- Add/remove items from cart
- Wishlist management
- User-specific data (cart and wishlist per user)

## 📁 Project Structure

```
E-commerce website/
├── index.html          # Main HTML file
├── style.css           # Main stylesheet with animations
├── images.css          # Product image definitions
├── script.js           # Frontend JavaScript (API integration)
├── server.js           # Express.js backend server
├── seed.js             # Database seeding script
├── package.json        # Node.js dependencies
├── .env                # Environment configuration
└── README.md           # This file
```

## 🛠️ Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Choose one option:
  - **Option 1**: Install MongoDB locally - [Download here](https://www.mongodb.com/try/download/community)
  - **Option 2**: Use MongoDB Atlas (cloud) - [Sign up free](https://www.mongodb.com/cloud/atlas)

### Step 1: Install Dependencies

Open terminal in the project directory and run:

```bash
npm install
```

This will install:
- express (web server)
- mongoose (MongoDB ODM)
- cors (cross-origin requests)
- dotenv (environment variables)
- body-parser (request parsing)
- nodemon (development auto-reload)

### Step 2: Configure MongoDB

**Option A: Local MongoDB**

1. Make sure MongoDB is running on your system
2. The default connection string in `.env` is already set:
   ```
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   ```

**Option B: MongoDB Atlas (Cloud)**

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
   ```

### Step 3: Seed the Database

Populate the database with sample products:

```bash
npm run seed
```

You should see:
```
✅ Connected to MongoDB
🗑️  Cleared existing products
✅ Successfully seeded database with 12 products
```

### Step 4: Start the Server

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:3000
📦 MongoDB URI: mongodb://localhost:27017/ecommerce
✅ Connected to MongoDB
```

### Step 5: Open the Website

Open your browser and navigate to:
```
http://localhost:3000
```

## 🎯 How to Use

### Navigation
- **Home**: Scroll to top and show all products
- **Shop**: Scroll to products section
- **Categories**: Open category filter menu
- **About**: Show about information

### Shopping
1. **Browse Products**: Scroll through featured products
2. **Search**: Use the search bar to find specific products
3. **Filter**: Click category tabs (Latest, Popular, Electronics, Apparel)
4. **Add to Cart**: Click "Add to Cart" button on any product
5. **View Cart**: Click the "Cart" button in navigation
6. **Wishlist**: Click the heart icon on products to save favorites

### Product Categories
- **Electronics**: MacBook, Sony Headphones, Canon Camera, iPhone, Samsung Watch, etc.
- **Apparel**: Nike Sneakers, Adidas Shoes, Leather Jacket, Sunglasses, Backpack, etc.

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/category/:category` - Get products by category
- `GET /api/products/search?q=query` - Search products
- `GET /api/products/:id` - Get single product

### Cart
- `GET /api/cart/:userId` - Get user's cart
- `POST /api/cart/:userId/add` - Add item to cart
- `PUT /api/cart/:userId/update/:itemId` - Update item quantity
- `DELETE /api/cart/:userId/remove/:productId` - Remove item from cart
- `DELETE /api/cart/:userId/clear` - Clear cart

### Wishlist
- `GET /api/wishlist/:userId` - Get user's wishlist
- `POST /api/wishlist/:userId/add` - Add to wishlist
- `DELETE /api/wishlist/:userId/remove/:productId` - Remove from wishlist

## 🎨 Customization

### Change User Name
The current user is set to "Aditya". To change:
1. Update `script.js` line 3:
   ```javascript
   const USER_ID = 'your-email@example.com';
   ```
2. Update `index.html` line 57:
   ```html
   <span>YourName</span>
   ```

### Add More Products
1. Edit `seed.js` and add products to the `products` array
2. Run `npm run seed` again

### Modify Colors
Edit CSS variables in `style.css`:
```css
:root {
    --primary-blue: #3B5998;
    --purple: #7C3AED;
    --pink: #EC4899;
}
```

### Change Port
Edit `.env` file:
```
PORT=3000
```

## 🗄️ Database Schema

### Product
```javascript
{
    name: String,
    price: Number,
    category: String,
    image: String,
    description: String,
    rating: Number,
    reviews: Number,
    inStock: Boolean,
    createdAt: Date
}
```

### Cart
```javascript
{
    userId: String,
    items: [{
        productId: ObjectId,
        name: String,
        price: Number,
        quantity: Number,
        image: String
    }],
    totalPrice: Number,
    updatedAt: Date
}
```

### User
```javascript
{
    name: String,
    email: String,
    wishlist: [ObjectId],
    createdAt: Date
}
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running (if using local installation)
- Check your connection string in `.env`
- For Atlas, ensure your IP is whitelisted

### Port Already in Use
- Change the port in `.env` file
- Or stop the process using port 3000

### Products Not Loading
- Make sure you ran `npm run seed`
- Check browser console for errors
- Verify server is running on http://localhost:3000

### CORS Errors
- The server has CORS enabled by default
- If issues persist, check browser console

## 🚀 Deployment

### Deploy to Heroku
1. Create a Heroku account
2. Install Heroku CLI
3. Run:
   ```bash
   heroku create your-app-name
   heroku config:set MONGODB_URI=your-mongodb-atlas-uri
   git push heroku main
   ```

### Deploy to Vercel/Netlify
- These are frontend-only platforms
- You'll need to deploy the backend separately (e.g., Heroku, Railway, Render)

## 📝 Technologies Used

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations
- **JavaScript (ES6+)** - Async/await, Fetch API
- **Google Fonts** - Inter font family
- **Font Awesome** - Icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## 📄 License

MIT License - Feel free to use this project for learning and development!

## 👨‍💻 Author

**Aditya**

---

**Enjoy your full-stack e-commerce website! 🎉**

Need help? Check the troubleshooting section or review the API endpoints documentation above.
