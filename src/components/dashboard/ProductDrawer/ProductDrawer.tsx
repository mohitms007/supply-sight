import React, { useState, useEffect } from "react";
import { useMutation } from "@apollo/client/react";
import { X } from "lucide-react";
import type { Product } from "@types";
import { UPDATE_DEMAND, TRANSFER_STOCK } from "@graphql/mutations";
import { GET_PRODUCTS, GET_KPIS } from "@graphql/queries";
import { Button } from "@/components/ui/Button/Button";

interface ProductDrawerProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  warehouses: string[];
}

export const ProductDrawer: React.FC<ProductDrawerProps> = ({
  product,
  isOpen,
  onClose,
  warehouses,
}) => {
  const [demandValue, setDemandValue] = useState(product?.demand || 0);
  const [transferAmount, setTransferAmount] = useState(0);
  const [transferFrom, setTransferFrom] = useState("");
  const [transferTo, setTransferTo] = useState("");

  const [updateDemandMutation, { loading: updateLoading }] = useMutation(
    UPDATE_DEMAND,
    {
      refetchQueries: [GET_PRODUCTS, GET_KPIS],
    },
  );

  const [transferStockMutation, { loading: transferLoading }] =
    useMutation(TRANSFER_STOCK);

  useEffect(() => {
    if (product) {
      setDemandValue(product.demand);
      setTransferAmount(0);
      setTransferFrom("");
      setTransferTo("");
    }
  }, [product]);

  const handleUpdateDemand = async () => {
    if (!product) return;

    try {
      await updateDemandMutation({
        variables: { productId: product.id, demand: demandValue },
      });
      onClose();
    } catch (error) {
      console.error("Error updating demand:", error);
    }
  };

  const handleTransferStock = async () => {
    if (!product) return;

    try {
      await transferStockMutation({
        variables: {
          productId: product.id,
          amount: transferAmount,
          from: transferFrom,
          to: transferTo,
        },
      });
      onClose();
    } catch (error) {
      console.error("Error transferring stock:", error);
    }
  };

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>
      <div className="ml-auto w-96 bg-white h-full shadow-xl relative overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white">
          <h2 className="text-lg font-semibold">Product Details</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="font-medium text-gray-900">{product.name}</h3>
            <p className="text-sm text-gray-600 mt-1">SKU: {product.sku}</p>
            <p className="text-sm text-gray-600">ID: {product.id}</p>
            <p className="text-sm text-gray-600">
              Warehouse: {product.warehouse}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-blue-600 font-medium">Current Stock</p>
              <p className="text-2xl font-bold text-blue-900">
                {product.stock}
              </p>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <p className="text-sm text-orange-600 font-medium">
                Current Demand
              </p>
              <p className="text-2xl font-bold text-orange-900">
                {product.demand}
              </p>
            </div>
          </div>

          <div className="border-t pt-6 space-y-4">
            <h4 className="font-medium text-gray-900">Update Demand</h4>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                New Demand
              </label>
              <input
                type="number"
                value={demandValue}
                onChange={(e) => setDemandValue(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="0"
              />
            </div>
            <Button
              onClick={handleUpdateDemand}
              disabled={updateLoading}
              className="w-full"
            >
              {updateLoading ? "Updating..." : "Update Demand"}
            </Button>
          </div>

          <div className="border-t pt-6 space-y-4">
            <h4 className="font-medium text-gray-900">Transfer Stock</h4>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Amount
              </label>
              <input
                type="number"
                value={transferAmount}
                onChange={(e) =>
                  setTransferAmount(parseInt(e.target.value) || 0)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="1"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  From
                </label>
                <select
                  value={transferFrom}
                  onChange={(e) => setTransferFrom(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select</option>
                  {warehouses.map((wh) => (
                    <option key={wh} value={wh}>
                      {wh}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  To
                </label>
                <select
                  value={transferTo}
                  onChange={(e) => setTransferTo(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select</option>
                  {warehouses.map((wh) => (
                    <option key={wh} value={wh}>
                      {wh}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <Button
              onClick={handleTransferStock}
              disabled={
                !transferAmount ||
                !transferFrom ||
                !transferTo ||
                transferLoading
              }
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
