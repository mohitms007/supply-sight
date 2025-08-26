import React from "react";
import { Package, TrendingUp, AlertTriangle } from "lucide-react";

import { KPICardSkeleton } from "@/components/ui/Skeletons";
import type { KPI } from "@/types";

interface KPICardsProps {
  kpis?: KPI;
  isLoading: boolean;
}

export const KPICards: React.FC<KPICardsProps> = ({ kpis, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <KPICardSkeleton />
        <KPICardSkeleton />
        <KPICardSkeleton />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex items-center">
          <Package className="w-8 h-8 text-blue-600" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Total Stock</p>
            <p className="text-2xl font-bold text-gray-900">
              {kpis?.totalStock?.toLocaleString() || 0}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex items-center">
          <TrendingUp className="w-8 h-8 text-orange-600" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Total Demand</p>
            <p className="text-2xl font-bold text-gray-900">
              {kpis?.totalDemand?.toLocaleString() || 0}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex items-center">
          <AlertTriangle className="w-8 h-8 text-green-600" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Fill Rate</p>
            <p className="text-2xl font-bold text-gray-900">
              {kpis?.fillRate?.toFixed(1) || 0}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
