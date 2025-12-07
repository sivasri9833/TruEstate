# Retail Sales Management System - Backend

## Overview
Backend API for the Retail Sales Management System built with Node.js and Express.

## Tech Stack
- Node.js
- Express.js
- CSV parsing for data import
- RESTful API architecture

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Place your sales data CSV file in `backend/data/sales_data.csv` (optional - sample data will be generated if not found)

3. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:3001`

## API Endpoints

### GET /api/sales

Retrieve filtered, sorted, and paginated sales data.

**Query Parameters:**
- `search` - Full-text search on Customer Name and Phone
- `region` - Filter by region (multi-select, comma-separated)
- `gender` - Filter by gender (multi-select, comma-separated)
- `ageMin` - Minimum age filter
- `ageMax` - Maximum age filter
- `category` - Filter by category (multi-select, comma-separated)
- `tags` - Filter by tags (multi-select, comma-separated)
- `paymentMethod` - Filter by payment method (multi-select, comma-separated)
- `dateFrom` - Start date filter (YYYY-MM-DD)
- `dateTo` - End date filter (YYYY-MM-DD)
- `sortBy` - Sort field (date, quantity, name, total)
- `sortOrder` - Sort direction (asc, desc)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

**Example:**
```
GET /api/sales?search=john&region=North&ageMin=25&sortBy=date&sortOrder=desc&page=1&limit=10
```

**Response:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "totalPages": 5,
    "hasNext": true,
    "hasPrev": false
  },
  "filters": {...}
}
```


