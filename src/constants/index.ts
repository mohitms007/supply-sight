export const PRODUCT_STATUS = {
  HEALTHY: "Healthy" as const,
  LOW: "Low" as const,
  CRITICAL: "Critical" as const,
} as const;

type ValueOf<T> = T[keyof T];

export const DATE_RANGES = {
  SEVEN_DAYS: "7d" as const,
  FOURTEEN_DAYS: "14d" as const,
  THIRTY_DAYS: "30d" as const,
} as const;

export type DateRangeValues = ValueOf<typeof DATE_RANGES>;

export const STATUS_CONFIGS = {
  [PRODUCT_STATUS.HEALTHY]: {
    bg: "bg-green-100",
    text: "text-green-800",
    dot: "bg-green-500",
  },
  [PRODUCT_STATUS.LOW]: {
    bg: "bg-yellow-100",
    text: "text-yellow-800",
    dot: "bg-yellow-500",
  },
  [PRODUCT_STATUS.CRITICAL]: {
    bg: "bg-red-100",
    text: "text-red-800",
    dot: "bg-red-500",
  },
} as const;

export const PAGINATION_CONFIG = {
  ITEMS_PER_PAGE: 5,
  TABLE_SKELETON_ROWS: 5,
} as const;
