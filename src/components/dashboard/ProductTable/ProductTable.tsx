import React from "react";

import { StatusPill } from "@/components/ui/StatusPill/StatusPill";
import { TableRowSkeleton } from "@/components/ui/Skeletons";
import { Pagination } from "@/components/dashboard/Pagination/Pagination";
import type { PaginationData, Product } from "@/types";
import { getProductStatus } from "@/utils/helpers";

interface ProductTableProps {
  products: Product[];
  isLoading: boolean;
  onProductClick: (product: Product) => void;
  pagination: PaginationData;
}

export const ProductTable: React.FC<ProductTableProps> = ({
  products,
  isLoading,
  onProductClick,
  pagination,
}) => {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                SKU
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Warehouse
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Demand
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRowSkeleton key={i} />
              ))
            ) : products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                  No products found matching your criteria
                </td>
              </tr>
            ) : (
              products.map((product) => {
                const status = getProductStatus(product);
                return (
                  <tr
                    key={product.id}
                    onClick={() => onProductClick(product)}
                    className={`cursor-pointer hover:bg-gray-50 transition-colors ${
                      status === "Critical" ? "bg-red-50 hover:bg-red-100" : ""
                    }`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {product.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {product.id}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {product.sku}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {product.warehouse}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {product.stock}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {product.demand}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusPill status={status} />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {!isLoading && products.length > 0 && <Pagination {...pagination} />}
    </div>
  );
};
