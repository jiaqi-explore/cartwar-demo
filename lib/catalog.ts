import catalogJson from "@/data/productCatalog.json";

export type CategoryKey =
  | "vegetables"
  | "fruit"
  | "protein"
  | "staples"
  | "dairy"
  | "treats";

export type CatalogItem = {
  id: string;
  name: string;
  category: CategoryKey;
  iconType?: "emoji" | "asset";
  iconValue?: string;
  minPrice: number;
  maxPrice: number;
  unit: string;
};

export type CatalogCategory = {
  key: CategoryKey;
  label: string;
};

export type ProductCatalog = {
  version: string;
  currency: string;
  estPriceRule: string;
  categories: CatalogCategory[];
  items: CatalogItem[];
};

const CATALOG = catalogJson as ProductCatalog;

export { CATALOG };

/** Estimated price by midpoint rule */
export function getEstPrice(item: CatalogItem): number {
  return (item.minPrice + item.maxPrice) / 2;
}

export function getCategories(): CatalogCategory[] {
  return CATALOG.categories;
}

export function getItemsByCategory(categoryKey: CategoryKey): CatalogItem[] {
  return CATALOG.items.filter((item) => item.category === categoryKey);
}

export function getItemById(id: string): CatalogItem | undefined {
  return CATALOG.items.find((item) => item.id === id);
}
