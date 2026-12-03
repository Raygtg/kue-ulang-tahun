export type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  size: string | null;
  image_url: string | null;
  is_available: boolean;
  created_at: string;
};

export type ProductFormValues = {
  name: string;
  description: string;
  price: number;
  size: string;
  image_url: string;
  is_available: boolean;
};