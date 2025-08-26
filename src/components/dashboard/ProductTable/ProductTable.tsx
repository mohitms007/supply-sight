import clsx from "clsx";

import { StatusPill } from "@/components/ui/StatusPill/StatusPill";
import { TableRowSkeleton } from "@/components/ui/Skeletons";
import { Pagination } from "@/components/dashboard/Pagination/Pagination";
import type { Product } from "@/types";
import { getProductStatus } from "@/utils/helpers";
import {
  PRODUCT_TABLE_STYLES,
  TABLE_CONFIG,
} from "@/constants/styles/productTableStyles";
import type { ProductTableProps } from "@/components/dashboard/ProductTable/types";

// Table column configuration for better maintainability
const TABLE_COLUMNS = [
  { key: "product", label: "Product" },
  { key: "sku", label: "SKU" },
  { key: "warehouse", label: "Warehouse" },
  { key: "stock", label: "Stock" },
  { key: "demand", label: "Demand" },
  { key: "status", label: "Status" },
] as const;

export const ProductTable = ({
  products,
  isLoading,
  onProductClick,
  pagination,
}: ProductTableProps) => {
  const renderTableHeader = () => (
    <thead className={PRODUCT_TABLE_STYLES.header.container}>
      <tr>
        {TABLE_COLUMNS.map((column) => (
          <th
            key={column.key}
            className={PRODUCT_TABLE_STYLES.header.cell}
            scope="col"
          >
            {column.label}
          </th>
        ))}
      </tr>
    </thead>
  );

  const renderLoadingRows = () =>
    Array.from({ length: TABLE_CONFIG.SKELETON_ROWS }).map((_, i) => (
      <TableRowSkeleton key={`skeleton-${i}`} />
    ));

  const renderEmptyState = () => (
    <tr>
      <td
        colSpan={TABLE_CONFIG.COLUMNS}
        className={PRODUCT_TABLE_STYLES.body.emptyRow}
        role="cell"
      >
        No products found matching your criteria
      </td>
    </tr>
  );

  const renderProductRow = (product: Product) => {
    const status = getProductStatus(product);
    const rowClasses = clsx(PRODUCT_TABLE_STYLES.row.base, {
      [PRODUCT_TABLE_STYLES.row.critical]: status === "Critical",
    });

    return (
      <tr
        key={product.id}
        onClick={() => onProductClick(product)}
        className={rowClasses}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onProductClick(product);
          }
        }}
        aria-label={`View details for ${product.name}`}
      >
        <td className={PRODUCT_TABLE_STYLES.cell.base}>
          <div>
            <div className={PRODUCT_TABLE_STYLES.cell.productInfo}>
              {product.name}
            </div>
            <div className={PRODUCT_TABLE_STYLES.cell.productId}>
              {product.id}
            </div>
          </div>
        </td>

        <td
          className={`${PRODUCT_TABLE_STYLES.cell.base} ${PRODUCT_TABLE_STYLES.cell.text}`}
        >
          {product.sku}
        </td>

        <td
          className={`${PRODUCT_TABLE_STYLES.cell.base} ${PRODUCT_TABLE_STYLES.cell.text}`}
        >
          {product.warehouse}
        </td>

        <td
          className={`${PRODUCT_TABLE_STYLES.cell.base} ${PRODUCT_TABLE_STYLES.cell.textBold}`}
        >
          {product.stock.toLocaleString()}
        </td>

        <td
          className={`${PRODUCT_TABLE_STYLES.cell.base} ${PRODUCT_TABLE_STYLES.cell.textBold}`}
        >
          {product.demand.toLocaleString()}
        </td>

        <td className={PRODUCT_TABLE_STYLES.cell.base}>
          <StatusPill status={status} />
        </td>
      </tr>
    );
  };

  const renderTableBody = () => (
    <tbody className={PRODUCT_TABLE_STYLES.body.container}>
      {isLoading
        ? renderLoadingRows()
        : products.length === 0
          ? renderEmptyState()
          : products.map(renderProductRow)}
    </tbody>
  );

  return (
    <div className={PRODUCT_TABLE_STYLES.container}>
      <div className={PRODUCT_TABLE_STYLES.scrollContainer}>
        <table
          className={PRODUCT_TABLE_STYLES.table}
          role="table"
          aria-label="Products table"
        >
          {renderTableHeader()}
          {renderTableBody()}
        </table>
      </div>

      {!isLoading && products.length > 0 && <Pagination {...pagination} />}
    </div>
  );
};
