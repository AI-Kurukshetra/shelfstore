export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  image_url: string | null;
  created_at: string;
};

export type ProductInsert = Omit<Product, "id" | "created_at">;

export type ProductUpdate = Partial<ProductInsert>;
