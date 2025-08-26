import { BarChart3 } from "lucide-react";
import { DATE_RANGES } from "@/constants";
import type { HeaderProps } from "@/components/dashboard/Header/types";

export const Header = ({
  dateRange,
  onDateRangeChange,
  isLoading,
}: HeaderProps) => {
  return (
    <div className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <BarChart3 className="w-8 h-8 text-blue-600 mr-3" />
            <h1 className="text-2xl font-bold text-gray-900">SupplySight</h1>
          </div>
          <div className="flex items-center space-x-2">
            {Object.values(DATE_RANGES).map((range) => (
              <button
                key={range}
                onClick={() => onDateRangeChange(range)}
                disabled={isLoading}
                className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors disabled:opacity-50 ${
                  dateRange === range
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
