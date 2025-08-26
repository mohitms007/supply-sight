import { gql } from "@apollo/client";

export const typeDefs = gql`
  type Product {
    id: ID!
    name: String!
    sku: String!
    warehouse: String!
    stock: Int!
    demand: Int!
  }

  type KPI {
    totalStock: Int!
    totalDemand: Int!
    fillRate: Float!
  }

  type TrendData {
    day: String!
    stock: Int!
    demand: Int!
  }

  type Query {
    products(search: String, warehouse: String, status: String): [Product!]!
    warehouses: [String!]!
    kpis(range: String!): KPI!
    trendData(range: String!): [TrendData!]!
  }

  type Mutation {
    updateDemand(productId: ID!, demand: Int!): Product!
    transferStock(
      productId: ID!
      amount: Int!
      from: String!
      to: String!
    ): Boolean!
  }
`;
