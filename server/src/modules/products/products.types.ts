export type ProductUnit = 'g' | 'ml';

export interface ProductRow {
  id: number;
  name: string;
  description: string;
  translated_name?: string | null;
  translated_description?: string | null;
  price: number;
  amount: number;
  unit: ProductUnit;
  rating: number;
  popularity: number;
  category_id: number;
  image_path: string;
}
