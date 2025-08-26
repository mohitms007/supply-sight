export const KPICardSkeleton = () => (
  <div className="bg-white p-6 rounded-lg shadow">
    <div className="flex items-center animate-pulse">
      <div className="w-8 h-8 bg-gray-200 rounded"></div>
      <div className="ml-4">
        <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
        <div className="h-8 bg-gray-200 rounded w-16"></div>
      </div>
    </div>
  </div>
);
