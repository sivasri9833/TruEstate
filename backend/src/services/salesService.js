import { getSalesData } from '../utils/dataLoader.js';
import { filterSales } from '../utils/filterUtils.js';
import { sortSales } from '../utils/sortUtils.js';
import { paginateSales } from '../utils/paginationUtils.js';

export const getFilteredSales = (queryParams) => {
  // Get all sales data
  let sales = getSalesData();

  // Extract filters from query params
  const filters = {
    search: queryParams.search,
    region: queryParams.region ? (Array.isArray(queryParams.region) ? queryParams.region : [queryParams.region]) : undefined,
    gender: queryParams.gender ? (Array.isArray(queryParams.gender) ? queryParams.gender : [queryParams.gender]) : undefined,
    ageMin: queryParams.ageMin,
    ageMax: queryParams.ageMax,
    category: queryParams.category ? (Array.isArray(queryParams.category) ? queryParams.category : [queryParams.category]) : undefined,
    tags: queryParams.tags ? (Array.isArray(queryParams.tags) ? queryParams.tags : [queryParams.tags]) : undefined,
    paymentMethod: queryParams.paymentMethod ? (Array.isArray(queryParams.paymentMethod) ? queryParams.paymentMethod : [queryParams.paymentMethod]) : undefined,
    dateFrom: queryParams.dateFrom,
    dateTo: queryParams.dateTo
  };

  // Apply filters
  sales = filterSales(sales, filters);

  // Apply sorting
  const sortBy = queryParams.sortBy || 'date';
  const sortOrder = queryParams.sortOrder || 'desc';
  sales = sortSales(sales, sortBy, sortOrder);

  // Apply pagination
  const page = queryParams.page || 1;
  const limit = queryParams.limit || 10;
  const result = paginateSales(sales, page, limit);

  return {
    ...result,
    filters: filters
  };
};


