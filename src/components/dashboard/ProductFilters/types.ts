export interface ProductFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedWarehouse: string;
  onWarehouseChange: (value: string) => void;
  selectedStatus: string;
  onStatusChange: (value: string) => void;
  warehouses: string[];
  isLoadingWarehouses: boolean;
}