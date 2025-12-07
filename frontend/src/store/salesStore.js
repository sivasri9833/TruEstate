import { create } from 'zustand';
import { salesAPI } from '../services/api';

const useSalesStore = create((set, get) => ({
  sales: [],
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false,
  },
  
  // Filters
  search: '',
  region: [],
  gender: [],
  ageMin: '',
  ageMax: '',
  category: [],
  tags: [],
  paymentMethod: [],
  dateFrom: '',
  dateTo: '',
  
  // Sorting
  sortBy: 'date',
  sortOrder: 'desc',
  
  // Actions
  setSearch: (search) => set({ search }),
  setRegion: (region) => set({ region }),
  setGender: (gender) => set({ gender }),
  setAgeMin: (ageMin) => set({ ageMin }),
  setAgeMax: (ageMax) => set({ ageMax }),
  setCategory: (category) => set({ category }),
  setTags: (tags) => set({ tags }),
  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
  setDateFrom: (dateFrom) => set({ dateFrom }),
  setDateTo: (dateTo) => set({ dateTo }),
  setSortBy: (sortBy) => set({ sortBy }),
  setSortOrder: (sortOrder) => set({ sortOrder }),
  setPage: (page) => set({ pagination: { ...get().pagination, page } }),
  
  // Reset filters
  resetFilters: () => set({
    search: '',
    region: [],
    gender: [],
    ageMin: '',
    ageMax: '',
    category: [],
    tags: [],
    paymentMethod: [],
    dateFrom: '',
    dateTo: '',
    sortBy: 'date',
    sortOrder: 'desc',
    pagination: { ...get().pagination, page: 1 },
  }),
  
  // Fetch sales
  fetchSales: async () => {
    set({ loading: true, error: null });
    
    try {
      const state = get();
      const params = {
        search: state.search || undefined,
        region: state.region.length > 0 ? state.region : undefined,
        gender: state.gender.length > 0 ? state.gender : undefined,
        ageMin: state.ageMin || undefined,
        ageMax: state.ageMax || undefined,
        category: state.category.length > 0 ? state.category : undefined,
        tags: state.tags.length > 0 ? state.tags : undefined,
        paymentMethod: state.paymentMethod.length > 0 ? state.paymentMethod : undefined,
        dateFrom: state.dateFrom || undefined,
        dateTo: state.dateTo || undefined,
        sortBy: state.sortBy,
        sortOrder: state.sortOrder,
        page: state.pagination.page,
        limit: state.pagination.limit,
      };
      
      // Remove undefined values
      Object.keys(params).forEach(key => params[key] === undefined && delete params[key]);
      
      const response = await salesAPI.getSales(params);
      
      set({
        sales: response.data,
        pagination: response.pagination,
        loading: false,
      });
    } catch (error) {
      set({
        error: error.message || 'Failed to fetch sales data',
        loading: false,
      });
    }
  },
}));

export default useSalesStore;


