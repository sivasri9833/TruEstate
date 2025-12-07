// Reusable filtering utility function
export const filterSales = (sales, filters) => {
  let filtered = [...sales];

  // Full-text search on Customer Name and Phone (case-insensitive)
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(sale => 
      sale.customerName.toLowerCase().includes(searchLower) ||
      sale.phone.toLowerCase().includes(searchLower)
    );
  }

  // Region filter (multi-select)
  if (filters.region && filters.region.length > 0) {
    const regions = Array.isArray(filters.region) ? filters.region : [filters.region];
    filtered = filtered.filter(sale => regions.includes(sale.region));
  }

  // Gender filter (multi-select)
  if (filters.gender && filters.gender.length > 0) {
    const genders = Array.isArray(filters.gender) ? filters.gender : [filters.gender];
    filtered = filtered.filter(sale => genders.includes(sale.gender));
  }

  // Age range filter
  if (filters.ageMin !== undefined && filters.ageMin !== null && filters.ageMin !== '') {
    const ageMin = parseInt(filters.ageMin);
    if (!isNaN(ageMin)) {
      filtered = filtered.filter(sale => sale.age >= ageMin);
    }
  }

  if (filters.ageMax !== undefined && filters.ageMax !== null && filters.ageMax !== '') {
    const ageMax = parseInt(filters.ageMax);
    if (!isNaN(ageMax)) {
      filtered = filtered.filter(sale => sale.age <= ageMax);
    }
  }

  // Category filter (multi-select)
  if (filters.category && filters.category.length > 0) {
    const categories = Array.isArray(filters.category) ? filters.category : [filters.category];
    filtered = filtered.filter(sale => categories.includes(sale.category));
  }

  // Tags filter (multi-select)
  if (filters.tags && filters.tags.length > 0) {
    const tags = Array.isArray(filters.tags) ? filters.tags : [filters.tags];
    filtered = filtered.filter(sale => 
      sale.tags && sale.tags.some(tag => tags.includes(tag))
    );
  }

  // Payment method filter (multi-select)
  if (filters.paymentMethod && filters.paymentMethod.length > 0) {
    const paymentMethods = Array.isArray(filters.paymentMethod) ? filters.paymentMethod : [filters.paymentMethod];
    filtered = filtered.filter(sale => paymentMethods.includes(sale.paymentMethod));
  }

  // Date range filter
  if (filters.dateFrom) {
    filtered = filtered.filter(sale => sale.date >= filters.dateFrom);
  }

  if (filters.dateTo) {
    filtered = filtered.filter(sale => sale.date <= filters.dateTo);
  }

  return filtered;
};


