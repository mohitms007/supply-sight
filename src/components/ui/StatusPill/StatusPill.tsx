import { STATUS_CONFIGS } from "@/constants";
import type { ProductStatus } from "@/types";
import React from "react";

interface StatusPillProps {
  status: ProductStatus;
}

export const StatusPill: React.FC<StatusPillProps> = ({ status }) => {
  const config = STATUS_CONFIGS[status];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${config.dot}`}></span>
      {status}
    </span>
  );
};
