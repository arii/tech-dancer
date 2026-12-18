import { MERCH_CATALOG_PRODUCTS } from '@/data/products/merch';
import type { ProductCatalogItem } from '@/data/products/catalog';

export function getAllMerchProducts(): ProductCatalogItem[] {
  return MERCH_CATALOG_PRODUCTS.filter((product, index, products) => products.findIndex((candidate) => candidate.id === product.id) === index);
}
