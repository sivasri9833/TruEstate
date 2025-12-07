import useSalesStore from '../store/salesStore';

const FilterPanel = () => {
  const store = useSalesStore();

  const regions = ['North', 'South', 'East', 'West', 'Central'];
  const genders = ['Male', 'Female', 'Other'];
  const categories = ['Electronics', 'Clothing', 'Food', 'Books', 'Home & Garden', 'Sports', 'Toys'];
  const paymentMethods = ['Credit Card', 'Debit Card', 'Cash', 'PayPal', 'Bank Transfer'];
  const tags = ['premium', 'discount', 'new', 'sale', 'bestseller', 'limited'];

  const toggleArrayFilter = (currentArray, value, setter) => {
    if (currentArray.includes(value)) {
      setter(currentArray.filter(item => item !== value));
    } else {
      setter([...currentArray, value]);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Filters</h2>
        <button
          onClick={() => {
            store.resetFilters();
            store.fetchSales();
          }}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          Reset All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Region Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Region
          </label>
          <div className="space-y-2">
            {regions.map((region) => (
              <label key={region} className="flex items-center">
                <input
                  type="checkbox"
                  checked={store.region.includes(region)}
                  onChange={() => {
                    toggleArrayFilter(store.region, region, store.setRegion);
                    store.fetchSales();
                  }}
                  className="mr-2"
                />
                <span className="text-sm">{region}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Gender Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gender
          </label>
          <div className="space-y-2">
            {genders.map((gender) => (
              <label key={gender} className="flex items-center">
                <input
                  type="checkbox"
                  checked={store.gender.includes(gender)}
                  onChange={() => {
                    toggleArrayFilter(store.gender, gender, store.setGender);
                    store.fetchSales();
                  }}
                  className="mr-2"
                />
                <span className="text-sm">{gender}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Age Range Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Age Range
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min"
              value={store.ageMin}
              onChange={(e) => {
                store.setAgeMin(e.target.value);
                store.fetchSales();
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="Max"
              value={store.ageMax}
              onChange={(e) => {
                store.setAgeMax(e.target.value);
                store.fetchSales();
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {categories.map((category) => (
              <label key={category} className="flex items-center">
                <input
                  type="checkbox"
                  checked={store.category.includes(category)}
                  onChange={() => {
                    toggleArrayFilter(store.category, category, store.setCategory);
                    store.fetchSales();
                  }}
                  className="mr-2"
                />
                <span className="text-sm">{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Payment Method Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Method
          </label>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {paymentMethods.map((method) => (
              <label key={method} className="flex items-center">
                <input
                  type="checkbox"
                  checked={store.paymentMethod.includes(method)}
                  onChange={() => {
                    toggleArrayFilter(store.paymentMethod, method, store.setPaymentMethod);
                    store.fetchSales();
                  }}
                  className="mr-2"
                />
                <span className="text-sm">{method}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Tags Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tags
          </label>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {tags.map((tag) => (
              <label key={tag} className="flex items-center">
                <input
                  type="checkbox"
                  checked={store.tags.includes(tag)}
                  onChange={() => {
                    toggleArrayFilter(store.tags, tag, store.setTags);
                    store.fetchSales();
                  }}
                  className="mr-2"
                />
                <span className="text-sm">{tag}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Date Range Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date Range
          </label>
          <div className="space-y-2">
            <input
              type="date"
              value={store.dateFrom}
              onChange={(e) => {
                store.setDateFrom(e.target.value);
                store.fetchSales();
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="date"
              value={store.dateTo}
              onChange={(e) => {
                store.setDateTo(e.target.value);
                store.fetchSales();
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;


