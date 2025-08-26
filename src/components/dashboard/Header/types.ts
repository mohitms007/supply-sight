import type { DateRangeValues } from "@/constants";

export interface HeaderProps {
  dateRange: string;
  onDateRangeChange: (range: DateRangeValues) => void;
  isLoading: boolean;
}
