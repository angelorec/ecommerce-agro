import { HiperProduct } from './types';

export type BulkWeightLabel = '250g' | '500g' | '1kg';

export interface BulkWeightOption {
  label: BulkWeightLabel;
  factor: number;
  grams: number;
}

export const BULK_WEIGHT_OPTIONS: BulkWeightOption[] = [
  { label: '250g', factor: 0.25, grams: 250 },
  { label: '500g', factor: 0.5,  grams: 500 },
  { label: '1kg',  factor: 1,    grams: 1000 },
];

export const DEFAULT_BULK_OPTION: BulkWeightOption = BULK_WEIGHT_OPTIONS[2]; // 1kg

/**
 * Products starting with "GR-" are sold in bulk ("A Granel"),
 * where the base Hiper price represents 1kg.
 */
export function isBulkProduct(product: Pick<HiperProduct, 'name'>): boolean {
  return product.name.trim().toUpperCase().startsWith('GR-');
}

/**
 * Calculates the price for a given bulk weight option, rounded to 2 decimal places.
 */
export function calculateBulkPrice(baseKgPrice: number, factor: number): number {
  return Math.round(baseKgPrice * factor * 100) / 100;
}

/**
 * Computes how many units of the selected weight are available based on kg stock.
 */
export function getBulkMaxStock(stockKg: number, factor: number): number {
  if (stockKg <= 0) return 0;
  return Math.max(1, Math.floor(stockKg / factor));
}

/**
 * Returns a product snapshot adjusted for the chosen bulk weight option
 * while preserving the real Hiper product ID for checkout integration.
 */
export function buildBulkCartProduct(
  product: HiperProduct,
  option: BulkWeightOption
): HiperProduct {
  return {
    ...product,
    price: calculateBulkPrice(product.price, option.factor),
    promotionalPrice:
      product.promotionalPrice !== undefined
        ? calculateBulkPrice(product.promotionalPrice, option.factor)
        : undefined,
    weight: option.factor,
    stock: getBulkMaxStock(product.stock, option.factor),
  };
}
