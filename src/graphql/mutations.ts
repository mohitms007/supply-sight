import { gql } from "@apollo/client";

export const UPDATE_DEMAND = gql`
  mutation UpdateDemand($productId: ID!, $demand: Int!) {
    updateDemand(productId: $productId, demand: $demand) {
      id
      name
      sku
      warehouse
      stock
      demand
    }
  }
`;

export const TRANSFER_STOCK = gql`
  mutation TransferStock(
    $productId: ID!
    $amount: Int!
    $from: String!
    $to: String!
  ) {
    transferStock(
      productId: $productId
      amount: $amount
      from: $from
      to: $to
    ) {
      id
      name
      sku
      warehouse
      stock
      demand
    }
  }
`;
