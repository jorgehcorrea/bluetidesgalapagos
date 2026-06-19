export interface FilterOptions {
  island?: string;
  activity?: string;
  difficulty?: string;
  priceMin?: number;
  priceMax?: number;
  sortBy?: 'price-asc' | 'price-desc' | 'title' | 'difficulty';
}
