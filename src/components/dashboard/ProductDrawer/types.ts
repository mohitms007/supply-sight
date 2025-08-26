import type { Product } from "@/types";

export interface ProductDrawerProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  warehouses: string[];
}
