# Retail Sales Management System

## Overview
A complete production-grade full-stack Retail Sales Management System built for the TruEstate SDE Intern Assignment. This system provides comprehensive search, filtering, sorting, and pagination capabilities for retail sales data.

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CSV Parser** - Data import and parsing
- **RESTful API** - Clean API architecture

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Zustand** - State management
- **Axios** - HTTP client
- **TailwindCSS** - Utility-first CSS framework

## Search Implementation

The search functionality provides full-text search on customer names and phone numbers with the following features:

- **Debounced Input**: 300ms debounce delay to reduce API calls
- **Case-Insensitive**: Searches are not case-sensitive
- **Multi-Field**: Searches across both customer name and phone fields
- **Real-time**: Updates results as user types (after debounce)

**Implementation Details:**
- Frontend: `useDebounce` hook delays search input
- Backend: `filterUtils.js` performs case-insensitive string matching
- Search term is passed as `search` query parameter

## Filter Implementation

The system supports comprehensive filtering with multiple filter types:

### Multi-Select Filters
- **Region**: North, South, East, West, Central
- **Gender**: Male, Female, Other
- **Category**: Electronics, Clothing, Food, Books, Home & Garden, Sports, Toys
- **Payment Method**: Credit Card, Debit Card, Cash, PayPal, Bank Transfer
- **Tags**: premium, discount, new, sale, bestseller, limited

### Range Filters
- **Age Range**: Minimum and maximum age filters
- **Date Range**: Start date and end date filters

**Implementation Details:**
- All filters are applied server-side for accuracy
- Multi-select filters accept arrays of values
- Range filters validate min/max relationships
- Filters are combined with AND logic
- Single reusable `filterSales` function in `utils/filterUtils.js`

## Sorting Implementation

Sorting supports multiple fields and directions:

- **Sort Fields**: date, quantity, name, total
- **Sort Order**: ascending (asc) or descending (desc)
- **Default**: date, descending (newest first)

**Implementation Details:**
- Clickable column headers in the table
- Visual indicators (↑/↓) show current sort field and direction
- Sorting is applied after filtering
- Immutable sorting (returns new array)

## Pagination Implementation

Pagination provides efficient data navigation:

- **Page Size**: 10 items per page (configurable)
- **Navigation**: Previous/Next buttons and page numbers
- **Metadata**: Shows current page, total pages, and result counts
- **State Preservation**: Pagination state maintained with filters and search

**Implementation Details:**
- Server-side pagination for performance
- Calculates offset and limit
- Returns pagination metadata (total, totalPages, hasNext, hasPrev)
- URL state sync for bookmarkable pages

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Place your sales data CSV file in `backend/data/sales_data.csv`
   - If no CSV is provided, sample data will be automatically generated

4. Start the server:
```bash
npm start
```

The backend will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional, defaults to localhost):
```
VITE_API_URL=http://localhost:3001/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### Running Both Services

Open two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
npm start
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

## Project Structure

```
root/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utilities (filter, sort, paginate)
│   │   ├── routes/         # API routes
│   │   ├── models/         # Data models
│   │   └── index.js        # Entry point
│   ├── data/               # CSV data files (optional)
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── store/         # Zustand store
│   │   ├── utils/         # Utility hooks
│   │   ├── styles/        # Global styles
│   │   └── main.jsx       # Entry point
│   ├── public/
│   ├── package.json
│   └── README.md
│
├── docs/
│   └── architecture.md    # Architecture documentation
│
└── README.md              # This file
```

## API Endpoints

### GET /api/sales

Retrieve filtered, sorted, and paginated sales data.

**Query Parameters:**
- `search` - Search term (customer name or phone)
- `region` - Region filter (comma-separated for multiple)
- `gender` - Gender filter (comma-separated for multiple)
- `ageMin` - Minimum age
- `ageMax` - Maximum age
- `category` - Category filter (comma-separated for multiple)
- `tags` - Tags filter (comma-separated for multiple)
- `paymentMethod` - Payment method filter (comma-separated for multiple)
- `dateFrom` - Start date (YYYY-MM-DD)
- `dateTo` - End date (YYYY-MM-DD)
- `sortBy` - Sort field (date, quantity, name, total)
- `sortOrder` - Sort direction (asc, desc)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

**Example Request:**
```
GET /api/sales?search=john&region=North&ageMin=25&sortBy=date&sortOrder=desc&page=1&limit=10
```

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "date": "2024-01-15",
      "customerName": "John Smith",
      "phone": "+1-555-123-4567",
      "region": "North",
      "gender": "Male",
      "age": 30,
      "category": "Electronics",
      "productName": "Electronics Product 1",
      "quantity": 2,
      "price": 99.99,
      "total": 199.98,
      "paymentMethod": "Credit Card",
      "tags": ["premium", "new"]
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "totalPages": 5,
    "hasNext": true,
    "hasPrev": false
  }
}
```

## Deployment

### Frontend Deployment (Vercel/Netlify)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `dist` folder to Vercel or Netlify
3. Set environment variable: `VITE_API_URL` to your backend URL

### Backend Deployment (Render/Railway/Vercel)

1. Set up Node.js environment
2. Install dependencies: `npm install`
3. Set environment variables if needed
4. Start command: `npm start`
5. Ensure port is configured (default: 3001)

### Environment Variables

**Backend:**
- `PORT` - Server port (default: 3001)

**Frontend:**
- `VITE_API_URL` - Backend API URL (default: http://localhost:3001/api)

## Features

✅ Full-text search with debouncing
✅ Multi-select filters
✅ Range filters (age, date)
✅ Sorting on multiple fields
✅ Pagination with navigation
✅ URL state management
✅ Responsive design
✅ Loading and empty states
✅ Error handling
✅ Clean architecture
✅ Production-ready code

## License

ISC

