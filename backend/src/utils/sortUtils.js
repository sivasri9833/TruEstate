// Sorting utility function
export const sortSales = (sales, sortBy, sortOrder = 'asc') => {
  const sorted = [...sales];
  const order = sortOrder.toLowerCase() === 'desc' ? -1 : 1;

  sorted.sort((a, b) => {
    let aVal, bVal;

    switch (sortBy) {
      case 'date':
        aVal = new Date(a.date);
        bVal = new Date(b.date);
        break;
      case 'quantity':
        aVal = a.quantity;
        bVal = b.quantity;
        break;
      case 'name':
        aVal = a.customerName.toLowerCase();
        bVal = b.customerName.toLowerCase();
        break;
      case 'total':
        aVal = a.total;
        bVal = b.total;
        break;
      default:
        return 0;
    }

    if (aVal < bVal) return -1 * order;
    if (aVal > bVal) return 1 * order;
    return 0;
  });

  return sorted;
};


