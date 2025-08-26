import { useState, useEffect } from "react";
import { useMutation } from "@apollo/client/react";
import { X } from "lucide-react";

import { Button } from "@/components/ui/Button/Button";
import type { ProductDrawerProps } from "@/components/dashboard/ProductDrawer/types";
import { PRODUCT_DRAWER_STYLES } from "@/constants/styles";
import { UPDATE_DEMAND, TRANSFER_STOCK } from "@graphql/mutations";
import { GET_PRODUCTS, GET_KPIS } from "@graphql/queries";

export const ProductDrawer = ({
  product,
  isOpen,
  onClose,
  warehouses,
}: ProductDrawerProps) => {
  const [demandValue, setDemandValue] = useState(0);
  const [transferAmount, setTransferAmount] = useState(0);
  const [transferFrom, setTransferFrom] = useState("");
  const [transferTo, setTransferTo] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [updateDemand, { loading: updateLoading }] = useMutation(
    UPDATE_DEMAND,
    {
      refetchQueries: [GET_PRODUCTS, GET_KPIS],
      onCompleted: () => {
        setTimeout(() => {
          onClose();
        }, 3000);
      },
      onError: (err) => {
        setErrors({ general: err.message });
      },
    }
  );

  const [transferStock, { loading: transferLoading }] = useMutation(
    TRANSFER_STOCK,
    {
      refetchQueries: [GET_PRODUCTS, GET_KPIS],
      onCompleted: (data) => {
        console.log(data);
        setTimeout(() => {
          onClose();
        }, 3000);
      },
      onError: (err) => {
        setErrors({ general: err.message });
      },
    }
  );

  useEffect(() => {
    if (product) {
      setDemandValue(product.demand);
      setTransferAmount(0);
      setTransferFrom(product.warehouse);
      setTransferTo("");
      setErrors({});
    }
  }, [product]);

  const validateAndUpdateDemand = () => {
    const newErrors: Record<string, string> = {};

    if (demandValue < 0) newErrors.demand = "Demand cannot be negative";
    if (demandValue > 10000) newErrors.demand = "Demand too high (max: 10,000)";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0 && product) {
      updateDemand({
        variables: { productId: product.id, demand: demandValue },
      });
    }
  };

  const validateAndTransferStock = () => {
    const newErrors: Record<string, string> = {};

    if (!transferAmount) newErrors.transferAmount = "Amount is required";
    if (transferAmount <= 0)
      newErrors.transferAmount = "Amount must be greater than 0";
    if (product && transferAmount > product.stock)
      newErrors.transferAmount = `Exceeds available stock (${product.stock})`;
    if (!transferFrom) newErrors.transferFrom = "Source warehouse required";
    if (!transferTo) newErrors.transferTo = "Destination warehouse required";
    if (transferFrom === transferTo)
      newErrors.transferTo = "Must be different from source";
    if (product && transferFrom !== product.warehouse)
      newErrors.transferFrom = `Product is in ${product.warehouse}`;

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0 && product) {
      console.log("Starting transfer...");
      transferStock({
        variables: {
          productId: product.id,
          amount: transferAmount,
          from: transferFrom,
          to: transferTo,
        },
      });
    }
  };

  if (!isOpen || !product) return null;

  return (
    <div className={PRODUCT_DRAWER_STYLES.overlay}>
      <div className={PRODUCT_DRAWER_STYLES.backdrop} onClick={onClose} />
      <div className={PRODUCT_DRAWER_STYLES.container}>
        {/* Header */}
        <div className={PRODUCT_DRAWER_STYLES.header}>
          <h2 className={PRODUCT_DRAWER_STYLES.title}>Product Details</h2>
          <button
            onClick={onClose}
            className={PRODUCT_DRAWER_STYLES.closeButton}
          >
            <X className={PRODUCT_DRAWER_STYLES.closeIcon} />
          </button>
        </div>

        <div className={PRODUCT_DRAWER_STYLES.content}>
          {/* General Error */}
          {errors.general && (
            <div className="bg-red-50 text-red-700 p-3 rounded mb-4">
              {errors.general}
            </div>
          )}

          {/* Product Info */}
          <div>
            <h3 className="font-medium text-gray-900">{product.name}</h3>
            <p className="text-sm text-gray-600">
              SKU: {product.sku} | ID: {product.id}
            </p>
            <p className="text-sm text-gray-600">
              Warehouse: {product.warehouse}
            </p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-3 rounded">
              <p className="text-sm text-blue-600">Stock</p>
              <p className="text-xl font-bold text-blue-900">{product.stock}</p>
            </div>
            <div className="bg-orange-50 p-3 rounded">
              <p className="text-sm text-orange-600">Demand</p>
              <p className="text-xl font-bold text-orange-900">
                {product.demand}
              </p>
            </div>
          </div>

          {/* Update Demand */}
          <div className="space-y-3 pt-4 border-t">
            <h4 className="font-medium">Update Demand</h4>
            <input
              type="number"
              value={demandValue}
              onChange={(e) => {
                setDemandValue(Number(e.target.value));
                if (errors.demand)
                  setErrors((prev) => ({ ...prev, demand: "" }));
              }}
              className={`w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 ${
                errors.demand ? "border-red-500" : ""
              }`}
              min="0"
              max="10000"
              disabled={updateLoading} // Disable input while loading
            />
            {errors.demand && (
              <p className="text-red-600 text-sm">{errors.demand}</p>
            )}
            <Button
              onClick={validateAndUpdateDemand}
              disabled={updateLoading}
              className="w-full"
            >
              {updateLoading ? "Updating..." : "Update Demand"}
            </Button>
          </div>

          {/* Transfer Stock */}
          <div className="space-y-3 pt-4 border-t">
            <h4 className="font-medium">Transfer Stock</h4>
            <input
              type="number"
              placeholder="Amount"
              value={transferAmount}
              onChange={(e) => {
                setTransferAmount(Number(e.target.value));
                if (errors.transferAmount)
                  setErrors((prev) => ({ ...prev, transferAmount: "" }));
              }}
              className={`w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 ${
                errors.transferAmount ? "border-red-500" : ""
              }`}
              min="1"
              max={product.stock}
              disabled={transferLoading} // Disable input while loading
            />
            {errors.transferAmount && (
              <p className="text-red-600 text-sm">{errors.transferAmount}</p>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <select
                  value={transferFrom}
                  onChange={(e) => {
                    setTransferFrom(e.target.value);
                    if (errors.transferFrom)
                      setErrors((prev) => ({ ...prev, transferFrom: "" }));
                  }}
                  className={`w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 ${
                    errors.transferFrom ? "border-red-500" : ""
                  }`}
                  disabled={transferLoading} // Disable select while loading
                >
                  {warehouses.map((wh) => (
                    <option key={wh} value={wh}>
                      {wh}
                    </option>
                  ))}
                </select>
                {errors.transferFrom && (
                  <p className="text-red-600 text-xs mt-1">
                    {errors.transferFrom}
                  </p>
                )}
              </div>

              <div>
                <select
                  value={transferTo}
                  onChange={(e) => {
                    setTransferTo(e.target.value);
                    if (errors.transferTo)
                      setErrors((prev) => ({ ...prev, transferTo: "" }));
                  }}
                  className={`w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 ${
                    errors.transferTo ? "border-red-500" : ""
                  }`}
                  disabled={transferLoading}
                >
                  <option value="">To warehouse</option>
                  {warehouses
                    .filter((wh) => wh !== transferFrom)
                    .map((wh) => (
                      <option key={wh} value={wh}>
                        {wh}
                      </option>
                    ))}
                </select>
                {errors.transferTo && (
                  <p className="text-red-600 text-xs mt-1">
                    {errors.transferTo}
                  </p>
                )}
              </div>
            </div>

            <Button
              onClick={validateAndTransferStock}
              disabled={transferLoading}
              variant="success"
              className="w-full"
            >
              {transferLoading ? "Transferring..." : "Transfer Stock"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
