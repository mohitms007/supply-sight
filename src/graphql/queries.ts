import { gql } from "@apollo/client";

export const GET_PRODUCTS = gql`
  query GetProducts($search: String, $warehouse: String, $status: String) {
    products(search: $search, warehouse: $warehouse, status: $status) {
      id
      name
      sku
      warehouse
      stock
      demand
    }
  }
`;

export const GET_WAREHOUSES = gql`
  query GetWarehouses {
    warehouses
  }
`;

export const GET_KPIS = gql`
  query GetKPIs($range: String!) {
    kpis(range: $range) {
      totalStock
      totalDemand
      fillRate
    }
  }
`;

export const GET_TREND_DATA = gql`
  query GetTrendData($range: String!) {
    trendData(range: $range) {
      day
      stock
      demand
    }
  }
`;
