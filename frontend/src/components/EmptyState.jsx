const EmptyState = () => {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4a9 9 0 110-18 9 9 0 010 18zm0 0v-4m0 4h6m-6 0H3m6 0v4m0-4v4"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">No sales found</h3>
        <p className="mt-1 text-sm text-gray-500">
          Try adjusting your search or filter criteria.
        </p>
      </div>
    </div>
  );
};

export default EmptyState;
