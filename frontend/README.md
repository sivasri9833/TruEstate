# Retail Sales Management System - Frontend

## Overview
Frontend application for the Retail Sales Management System built with React and Vite.

## Tech Stack
- React 18
- Vite
- React Router
- Zustand (State Management)
- Axios (API calls)
- TailwindCSS (Styling)

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

The application will run on `http://localhost:3000`

3. Build for production:
```bash
npm run build
```

## Features

- **Debounced Search**: 300ms debounce on customer name and phone search
- **Multi-select Filters**: Region, Gender, Category, Payment Method, Tags
- **Range Filters**: Age range and Date range
- **Sorting**: Sort by date, quantity, name, or total (ascending/descending)
- **Pagination**: 10 items per page with navigation
- **URL State Management**: All filters and state synced with URL query parameters
- **Responsive Design**: Mobile-friendly layout

## Environment Variables

Create a `.env` file in the frontend directory:

```
VITE_API_URL=http://localhost:3001/api
```

For production, update this to your deployed backend URL.
