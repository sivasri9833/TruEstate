import { getFilteredSales } from '../services/salesService.js';

export const getSales = async (req, res) => {
  try {
    const result = getFilteredSales(req.query);
    
    res.json({
      success: true,
      data: result.data.map(sale => sale.toJSON()),
      pagination: result.pagination,
      filters: result.filters
    });
  } catch (error) {
    console.error('Error fetching sales:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching sales data',
      error: error.message
    });
  }
};


