# 🏗️ E-Commerce Website Architecture

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT SIDE                              │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                      FRONTEND                              │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │  │
│  │  │  index.html │  │  style.css  │  │  script.js  │       │  │
│  │  │             │  │             │  │             │       │  │
│  │  │ - Navigation│  │ - Gradients │  │ - API Calls │       │  │
│  │  │ - Hero      │  │ - Animations│  │ - Cart Mgmt │       │  │
│  │  │ - Products  │  │ - Responsive│  │ - Search    │       │  │
│  │  │ - Cart UI   │  │ - Modern UI │  │ - Wishlist  │       │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘       │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP Requests (Fetch API)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         SERVER SIDE                              │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                   EXPRESS.JS SERVER                        │  │
│  │                     (server.js)                            │  │
│  │                                                            │  │
│  │  ┌──────────────────────────────────────────────────┐    │  │
│  │  │              API ENDPOINTS                        │    │  │
│  │  │                                                   │    │  │
│  │  │  Products API:                                    │    │  │
│  │  │  • GET  /api/products                            │    │  │
│  │  │  • GET  /api/products/category/:category         │    │  │
│  │  │  • GET  /api/products/search?q=query             │    │  │
│  │  │  • GET  /api/products/:id                        │    │  │
│  │  │                                                   │    │  │
│  │  │  Cart API:                                        │    │  │
│  │  │  • GET    /api/cart/:userId                      │    │  │
│  │  │  • POST   /api/cart/:userId/add                  │    │  │
│  │  │  • PUT    /api/cart/:userId/update/:itemId       │    │  │
│  │  │  • DELETE /api/cart/:userId/remove/:productId    │    │  │
│  │  │  • DELETE /api/cart/:userId/clear                │    │  │
│  │  │                                                   │    │  │
│  │  │  Wishlist API:                                    │    │  │
│  │  │  • GET    /api/wishlist/:userId                  │    │  │
│  │  │  • POST   /api/wishlist/:userId/add              │    │  │
│  │  │  • DELETE /api/wishlist/:userId/remove/:id       │    │  │
│  │  └──────────────────────────────────────────────────┘    │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Mongoose ODM
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATABASE LAYER                              │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                    MongoDB Database                        │  │
│  │                                                            │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐      │  │
│  │  │  Products   │  │    Carts    │  │    Users    │      │  │
│  │  │ Collection  │  │ Collection  │  │ Collection  │      │  │
│  │  │             │  │             │  │             │      │  │
│  │  │ - name      │  │ - userId    │  │ - name      │      │  │
│  │  │ - price     │  │ - items[]   │  │ - email     │      │  │
│  │  │ - category  │  │ - totalPrice│  │ - wishlist[]│      │  │
│  │  │ - image     │  │ - updatedAt │  │ - createdAt │      │  │
│  │  │ - rating    │  │             │  │             │      │  │
│  │  │ - reviews   │  │             │  │             │      │  │
│  │  │ - inStock   │  │             │  │             │      │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘      │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Loading Products
```
User Opens Website
       ↓
Frontend (script.js) → GET /api/products
       ↓
Express Server (server.js) → Query MongoDB
       ↓
MongoDB → Returns Products
       ↓
Server → Sends JSON Response
       ↓
Frontend → Displays Products in Grid
```

### 2. Adding to Cart
```
User Clicks "Add to Cart"
       ↓
Frontend → POST /api/cart/:userId/add
       ↓
Server → Find/Create Cart for User
       ↓
Server → Add Product to Cart Items
       ↓
Server → Calculate Total Price
       ↓
MongoDB → Save Updated Cart
       ↓
Server → Return Updated Cart
       ↓
Frontend → Update Cart Display (Badge)
```

### 3. Searching Products
```
User Types in Search Box
       ↓
Frontend → GET /api/products/search?q=query
       ↓
Server → MongoDB Regex Search
       ↓
MongoDB → Find Matching Products
       ↓
Server → Return Results
       ↓
Frontend → Display Filtered Products
```

### 4. Category Filtering
```
User Clicks Category Tab
       ↓
Frontend → GET /api/products/category/:category
       ↓
Server → Query Products by Category
       ↓
MongoDB → Return Filtered Products
       ↓
Server → Send JSON Response
       ↓
Frontend → Update Product Grid
```

## Technology Stack

### Frontend
- **HTML5**: Semantic markup, SEO-friendly
- **CSS3**: Modern styling, animations, gradients
- **JavaScript ES6+**: Async/await, Fetch API, DOM manipulation
- **Google Fonts**: Inter font family
- **Font Awesome**: Icon library

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **Mongoose**: MongoDB object modeling
- **CORS**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **body-parser**: Request body parsing

### Database
- **MongoDB**: NoSQL document database
- **Collections**: Products, Carts, Users
- **Indexing**: Optimized queries

## File Structure & Responsibilities

```
├── Frontend Files
│   ├── index.html      → UI structure, semantic HTML
│   ├── style.css       → Styling, animations, responsive design
│   ├── images.css      → Product image URLs
│   └── script.js       → API integration, event handlers, UI updates
│
├── Backend Files
│   ├── server.js       → Express server, API routes, MongoDB connection
│   ├── seed.js         → Database seeding script
│   └── .env            → Environment configuration
│
├── Configuration
│   ├── package.json    → Dependencies, scripts
│   └── .gitignore      → Git ignore rules
│
└── Documentation
    ├── README.md       → Full documentation
    ├── QUICK_START.md  → Setup guide
    └── ARCHITECTURE.md → This file
```

## Security Considerations

### Current Implementation
- CORS enabled for development
- Environment variables for sensitive data
- Input sanitization via Mongoose schemas

### Production Recommendations
1. Add authentication (JWT tokens)
2. Implement rate limiting
3. Add input validation middleware
4. Use HTTPS
5. Sanitize user inputs
6. Add CSRF protection
7. Implement proper error handling
8. Add logging system

## Scalability Considerations

### Current Setup
- Single server instance
- Direct MongoDB connection
- In-memory session (user ID in frontend)

### Future Enhancements
1. **Authentication**: JWT-based auth system
2. **Session Management**: Redis for sessions
3. **Caching**: Redis for product caching
4. **Load Balancing**: Multiple server instances
5. **CDN**: Static asset delivery
6. **Image Storage**: AWS S3 or Cloudinary
7. **Payment Integration**: Stripe/PayPal
8. **Email Service**: SendGrid for notifications
9. **Analytics**: Google Analytics integration
10. **Search**: Elasticsearch for advanced search

## API Response Format

### Success Response
```json
{
  "data": [...],
  "status": "success"
}
```

### Error Response
```json
{
  "error": "Error message",
  "status": "error"
}
```

## Performance Optimization

### Frontend
- Lazy loading for images
- Debounced search input
- Cached API responses
- Minified CSS/JS (production)

### Backend
- Database indexing
- Query optimization
- Connection pooling
- Gzip compression

### Database
- Indexed fields: name, category, price
- Lean queries for read operations
- Aggregation for complex queries

---

**This architecture provides a solid foundation for a production-ready e-commerce application!** 🚀
