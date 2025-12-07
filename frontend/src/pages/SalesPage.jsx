import { useEffect } from 'react';
import { useQueryParams } from '../utils/useQueryParams';
import useSalesStore from '../store/salesStore';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import SalesTable from '../components/SalesTable';
import Pagination from '../components/Pagination';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';

const SalesPage = () => {
  const { updateQueryParams } = useQueryParams();
  const sales = useSalesStore((state) => state.sales);
  const loading = useSalesStore((state) => state.loading);
  const error = useSalesStore((state) => state.error);
  const fetchSales = useSalesStore((state) => state.fetchSales);
  const pagination = useSalesStore((state) => state.pagination);
  const search = useSalesStore((state) => state.search);
  const region = useSalesStore((state) => state.region);
  const gender = useSalesStore((state) => state.gender);
  const ageMin = useSalesStore((state) => state.ageMin);
  const ageMax = useSalesStore((state) => state.ageMax);
  const category = useSalesStore((state) => state.category);
  const tags = useSalesStore((state) => state.tags);
  const paymentMethod = useSalesStore((state) => state.paymentMethod);
  const dateFrom = useSalesStore((state) => state.dateFrom);
  const dateTo = useSalesStore((state) => state.dateTo);
  const sortBy = useSalesStore((state) => state.sortBy);
  const sortOrder = useSalesStore((state) => state.sortOrder);

  useEffect(() => {
    fetchSales();
  }, [fetchSales]);

  // Sync URL params when state changes
  useEffect(() => {
    updateQueryParams();
  }, [search, region, gender, ageMin, ageMax, category, tags, paymentMethod, dateFrom, dateTo, sortBy, sortOrder, pagination.page, updateQueryParams]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Retail Sales Management System</h1>
          <p className="mt-2 text-sm text-gray-600">
            Search, filter, and manage your retail sales data
          </p>
        </div>

        <SearchBar />

        <FilterPanel />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            <p className="font-medium">Error: {error}</p>
          </div>
        )}

        {loading ? (
          <LoadingState />
        ) : sales.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                Showing {sales.length} of {pagination.total} results
              </p>
            </div>
            <SalesTable />
            <div className="mt-6">
              <Pagination />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SalesPage;
