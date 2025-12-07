# Retail Sales Management System - Architecture Documentation

## Overview
This document describes the architecture, data flow, and module responsibilities of the Retail Sales Management System.

## Backend Architecture

### Folder Structure
```
backend/
├── src/
│   ├── controllers/     # Request handlers
│   ├── services/        # Business logic
│   ├── utils/           # Utility functions (filtering, sorting, pagination)
│   ├── routes/          # API route definitions
│   ├── models/          # Data models
│   └── index.js         # Application entry point
├── data/                # CSV data files (optional)
└── package.json
```

### Module Responsibilities

#### Controllers (`controllers/salesController.js`)
- Handle HTTP requests and responses
- Validate request parameters
- Call service layer
- Format API responses
- Error handling

#### Services (`services/salesService.js`)
- Orchestrate business logic
- Coordinate between utilities
- Apply filters, sorting, and pagination in sequence
- Return processed data

#### Utilities
- **`utils/dataLoader.js`**: Loads and parses CSV data, generates sample data if CSV not found
- **`utils/filterUtils.js`**: Reusable filtering function supporting all filter types
- **`utils/sortUtils.js`**: Sorting logic for multiple fields
- **`utils/paginationUtils.js`**: Pagination calculation and data slicing

#### Models (`models/Sale.js`)
- Defines Sale data structure
- Normalizes data on construction
- Provides `toJSON()` method for serialization

#### Routes (`routes/salesRoutes.js`)
- Defines API endpoints
- Maps routes to controllers

### API Data Flow

1. **Request** → Express Router
2. **Router** → Controller
3. **Controller** → Service
4. **Service** → Utilities (Filter → Sort → Paginate)
5. **Utilities** → Process data
6. **Service** → Returns processed data
7. **Controller** → Formats response
8. **Response** → Client

### Filtering Implementation

The `filterSales` function in `utils/filterUtils.js` is a single, reusable function that:
- Accepts sales array and filters object
- Applies all filters sequentially
- Supports:
  - Full-text search (case-insensitive)
  - Multi-select filters (arrays)
  - Range filters (min/max)
  - Date range filters

### Sorting Implementation

The `sortSales` function in `utils/sortUtils.js`:
- Supports multiple sort fields: date, quantity, name, total
- Handles ascending/descending order
- Returns new sorted array (immutable)

### Pagination Implementation

The `paginateSales` function in `utils/paginationUtils.js`:
- Calculates offset and limit
- Slices data array
- Returns data with pagination metadata

## Frontend Architecture

### Folder Structure
```
frontend/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/           # Page components
│   ├── services/        # API service layer
│   ├── store/           # Zustand state management
│   ├── utils/           # Utility hooks and functions
│   ├── styles/          # Global styles
│   ├── App.jsx          # Main app component
│   └── main.jsx         # Application entry point
├── public/              # Static assets
└── package.json
```

### Module Responsibilities

#### Components
- **`SearchBar.jsx`**: Debounced search input
- **`FilterPanel.jsx`**: Multi-select and range filters
- **`SalesTable.jsx`**: Data table with sorting
- **`Pagination.jsx`**: Page navigation
- **`LoadingState.jsx`**: Loading indicator
- **`EmptyState.jsx`**: Empty results message

#### Pages
- **`SalesPage.jsx`**: Main page orchestrating all components

#### State Management (`store/salesStore.js`)
Zustand store managing:
- Sales data
- Loading/error states
- All filter states
- Sorting state
- Pagination state
- Actions to update state and fetch data

#### Services (`services/api.js`)
- Axios instance configuration
- API endpoint definitions
- Request/response handling

#### Utilities
- **`useDebounce.js`**: Custom hook for debouncing values
- **`useQueryParams.js`**: Syncs URL query params with store state

### State Management Flow

1. **User Action** (search, filter, sort, paginate)
2. **Component** updates Zustand store
3. **Store** triggers `fetchSales()` action
4. **API Service** makes HTTP request
5. **Backend** processes and returns data
6. **Store** updates with new data
7. **Components** re-render with new data
8. **URL** syncs with current state

### URL State Management

All application state is synced with URL query parameters:
- Enables bookmarking and sharing
- Browser back/forward navigation
- Direct URL access to filtered views

The `useQueryParams` hook:
- Reads URL params on mount
- Updates store from URL
- Writes store changes to URL

### Component Hierarchy

```
App
└── Router
    └── SalesPage
        ├── SearchBar
        ├── FilterPanel
        ├── SalesTable
        └── Pagination
```

## Data Flow Diagram

```
┌─────────────┐
│   Browser   │
└──────┬──────┘
       │
       │ HTTP Request (with query params)
       ▼
┌─────────────┐
│  Frontend   │
│  (React)    │
└──────┬──────┘
       │
       │ API Call (Axios)
       ▼
┌─────────────┐
│   Backend   │
│  (Express)  │
└──────┬──────┘
       │
       │ Process Request
       ▼
┌─────────────┐
│  Controller │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Service   │
└──────┬──────┘
       │
       ├──► Filter Utils
       ├──► Sort Utils
       └──► Pagination Utils
       │
       ▼
┌─────────────┐
│   Response  │
│  (JSON)     │
└──────┬──────┘
       │
       │ HTTP Response
       ▼
┌─────────────┐
│  Frontend   │
│  (Update    │
│   Store)    │
└──────┬──────┘
       │
       │ Re-render
       ▼
┌─────────────┐
│   Browser   │
└─────────────┘
```

## Key Design Decisions

### 1. Single Filter Function
- All filtering logic in one reusable function
- Easy to maintain and extend
- Consistent filtering behavior

### 2. Separation of Concerns
- Controller → Service → Utils pattern
- Clear responsibility boundaries
- Easy to test and modify

### 3. Zustand for State Management
- Lightweight and simple
- No boilerplate compared to Redux
- Good performance

### 4. URL State Sync
- Better UX (bookmarkable, shareable)
- Browser navigation support
- State persistence

### 5. Debounced Search
- Reduces API calls
- Better performance
- Smoother user experience

## Error Handling

### Backend
- Try-catch blocks in controllers
- Error responses with appropriate status codes
- Console logging for debugging

### Frontend
- Error state in Zustand store
- Error display in UI
- Graceful degradation

## Performance Considerations

1. **Debounced Search**: Reduces unnecessary API calls
2. **Pagination**: Limits data transfer
3. **Client-side Filtering**: Could be moved to backend for large datasets
4. **Memoization**: Components can be memoized if needed
5. **Lazy Loading**: Could implement for large datasets

## Future Enhancements

1. Caching layer (Redis)
2. Database integration (PostgreSQL/MongoDB)
3. Real-time updates (WebSockets)
4. Export functionality (CSV/PDF)
5. Advanced analytics dashboard
6. User authentication
7. Role-based access control

