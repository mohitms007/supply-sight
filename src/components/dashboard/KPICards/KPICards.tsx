import { Package, TrendingUp, AlertTriangle } from "lucide-react";

import { KPICardSkeleton } from "@/components/ui/Skeletons";
import { KPI_CARD_STYLES } from "@/constants/styles/kpiStyles";
import type { KPICardsProps } from "@/components/dashboard/KPICards/types";

export const KPICards = ({ kpis, isLoading }: KPICardsProps) => {
  if (isLoading) {
    return (
      <div className={KPI_CARD_STYLES.container}>
        <KPICardSkeleton />
        <KPICardSkeleton />
        <KPICardSkeleton />
      </div>
    );
  }

  return (
    <div className={KPI_CARD_STYLES.container}>
      <div className={KPI_CARD_STYLES.card}>
        <div className={KPI_CARD_STYLES.cardContent}>
          <Package
            className={`${KPI_CARD_STYLES.icon} ${KPI_CARD_STYLES.iconColors.stock}`}
          />
          <div className={KPI_CARD_STYLES.textContainer}>
            <p className={KPI_CARD_STYLES.label}>Total Stock</p>
            <p className={KPI_CARD_STYLES.value}>
              {kpis?.totalStock?.toLocaleString() || 0}
            </p>
          </div>
        </div>
      </div>

      <div className={KPI_CARD_STYLES.card}>
        <div className={KPI_CARD_STYLES.cardContent}>
          <TrendingUp
            className={`${KPI_CARD_STYLES.icon} ${KPI_CARD_STYLES.iconColors.demand}`}
          />
          <div className={KPI_CARD_STYLES.textContainer}>
            <p className={KPI_CARD_STYLES.label}>Total Demand</p>
            <p className={KPI_CARD_STYLES.value}>
              {kpis?.totalDemand?.toLocaleString() || 0}
            </p>
          </div>
        </div>
      </div>

      <div className={KPI_CARD_STYLES.card}>
        <div className={KPI_CARD_STYLES.cardContent}>
          <AlertTriangle
            className={`${KPI_CARD_STYLES.icon} ${KPI_CARD_STYLES.iconColors.fillRate}`}
          />
          <div className={KPI_CARD_STYLES.textContainer}>
            <p className={KPI_CARD_STYLES.label}>Fill Rate</p>
            <p className={KPI_CARD_STYLES.value}>
              {kpis?.fillRate?.toFixed(1) || 0}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
