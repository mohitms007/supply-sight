import type {
  Product,
  KPI,
  TrendData,
  ProductFilters,
  WarehouseArgs,
} from "./types";

// Your sample data
const mockProducts: Product[] = [
  {
    id: "P-1001",
    name: "12mm Hex Bolt",
    sku: "HEX-12-100",
    warehouse: "BLR-A",
    stock: 180,
    demand: 120,
  },
  {
    id: "P-1002",
    name: "Steel Washer",
    sku: "WSR-08-500",
    warehouse: "BLR-A",
    stock: 50,
    demand: 80,
  },
  {
    id: "P-1003",
    name: "M8 Nut",
    sku: "NUT-08-200",
    warehouse: "PNQ-C",
    stock: 80,
    demand: 80,
  },
  {
    id: "P-1004",
    name: "Bearing 608ZZ",
    sku: "BRG-608-50",
    warehouse: "DEL-B",
    stock: 24,
    demand: 120,
  },
];

// Helper functions
const getProductStatus = (product: Product): string => {
  if (product.stock > product.demand) return "Healthy";
  if (product.stock === product.demand) return "Low";
  return "Critical";
};

const generateTrendData = (days: number): TrendData[] => {
  return Array.from({ length: days }, (_, i) => ({
    day: `Day ${i + 1}`,
    stock: Math.floor(Math.random() * 500) + 400,
    demand: Math.floor(Math.random() * 400) + 300,
  }));
};

// keeping it minimal for the mock setup
interface ResolverContext {
  timestamp?: Date;
}

interface QueryResolvers {
  products: (
    parent: unknown,
    args: ProductFilters,
    context: ResolverContext
  ) => Product[];
  warehouses: (
    parent: unknown,
    args: WarehouseArgs,
    context: ResolverContext
  ) => string[];
  kpis: (
    parent: unknown,
    args: { range: string },
    context: ResolverContext
  ) => KPI;
  trendData: (
    parent: unknown,
    args: { range: string },
    context: ResolverContext
  ) => TrendData[];
}

interface MutationResolvers {
  updateDemand: (
    parent: unknown,
    args: { productId: string; demand: number },
    context: ResolverContext
  ) => Product;
  transferStock: (
    parent: unknown,
    args: { productId: string; amount: number; from: string; to: string },
    context: ResolverContext
  ) => Product;
}

const Query: QueryResolvers = {
  products: (_, { search, warehouse, status }) => {
    let filtered = mockProducts;

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.sku.toLowerCase().includes(searchLower) ||
          p.id.toLowerCase().includes(searchLower)
      );
    }

    if (warehouse) {
      filtered = filtered.filter((p) => p.warehouse === warehouse);
    }

    if (status && status !== "All") {
      filtered = filtered.filter((p) => getProductStatus(p) === status);
    }

    return filtered;
  },

  warehouses: () => {
    return [...new Set(mockProducts.map((p) => p.warehouse))];
  },

  kpis: () => {
    const totalStock = mockProducts.reduce((sum, p) => sum + p.stock, 0);
    const totalDemand = mockProducts.reduce((sum, p) => sum + p.demand, 0);
    const fillRate =
      totalDemand > 0
        ? (mockProducts.reduce(
            (sum, p) => sum + Math.min(p.stock, p.demand),
            0
          ) /
            totalDemand) *
          100
        : 0;

    return {
      totalStock,
      totalDemand,
      fillRate: Math.round(fillRate * 10) / 10,
    };
  },

  trendData: (_, { range }) => {
    const days = range === "7d" ? 7 : range === "14d" ? 14 : 30;
    return generateTrendData(days);
  },
};

const Mutation: MutationResolvers = {
  updateDemand: (_, { productId, demand }) => {
    const productIndex = mockProducts.findIndex((p) => p.id === productId);
    if (productIndex === -1) {
      throw new Error("Product not found");
    }

    mockProducts[productIndex].demand = demand;
    return mockProducts[productIndex];
  },

  transferStock: (_, { productId, amount, from, to }) => {
    const productIndex = mockProducts.findIndex((p) => p.id === productId);
    if (productIndex === -1) {
      throw new Error("Product not found");
    }

    const product = mockProducts[productIndex];

    if (product.warehouse !== from) {
      throw new Error(
        `Product is not in warehouse ${from}. Currently in ${product.warehouse}`
      );
    }

    if (product.stock < amount) {
      throw new Error(
        `Insufficient stock. Available: ${product.stock}, Required: ${amount}`
      );
    }

    let updatedProduct: Product;

    if (amount === product.stock) {
      // Full transfer → update warehouse of the same product
      product.warehouse = to;
      updatedProduct = product;
    } else {
      // Partial transfer → create a new product in destination warehouse
      const newProductId = `${productId}-${Date.now()}`;
      const transferredProduct: Product = {
        ...product,
        id: newProductId,
        warehouse: to,
        stock: amount,
      };

      mockProducts.push(transferredProduct);
      product.stock -= amount;

      updatedProduct = transferredProduct;
    }

    return updatedProduct;
  },
};

export const resolvers = {
  Query,
  Mutation,
};
