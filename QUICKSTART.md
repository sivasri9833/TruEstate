# Quick Start Guide

## Prerequisites
- Node.js v18 or higher
- npm or yarn

## Installation & Setup

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### 3. Start Backend Server
```bash
cd ../backend
npm start
```
Backend will run on `http://localhost:3001`

### 4. Start Frontend (in a new terminal)
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:3000`

## Using the Application

1. Open `http://localhost:3000` in your browser
2. The application will automatically load sample data (500 sales records)
3. Use the search bar to search by customer name or phone
4. Apply filters using the filter panel
5. Click column headers to sort
6. Navigate pages using pagination controls

## Features to Test

- **Search**: Type in the search bar (debounced 300ms)
- **Filters**: 
  - Multi-select: Region, Gender, Category, Payment Method, Tags
  - Range: Age (min/max), Date (from/to)
- **Sorting**: Click on Date, Quantity, or Name column headers
- **Pagination**: Use Previous/Next or page numbers
- **URL State**: All filters are synced with URL - try refreshing or sharing the URL

## Sample Data

If you don't provide a CSV file in `backend/data/sales_data.csv`, the system will automatically generate 500 sample sales records with:
- Random customer names and contact info
- Various regions, genders, categories
- Date range: 2023-01-01 to 2024-12-31
- Random quantities, prices, and payment methods

## Troubleshooting

### Backend not starting
- Check if port 3001 is available
- Verify Node.js version: `node --version`
- Check for errors in terminal

### Frontend not connecting to backend
- Ensure backend is running on port 3001
- Check browser console for CORS errors
- Verify `VITE_API_URL` in `.env` file (if using custom URL)

### No data showing
- Check browser console for errors
- Verify backend is running and accessible
- Check network tab in browser dev tools

