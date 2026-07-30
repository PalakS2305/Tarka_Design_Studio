export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Outerwear' | 'Knitwear' | 'Shirts' | 'Bottoms' | 'Accessories';
  shortDescription: string;
  description: string;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  isNew?: boolean;
}
