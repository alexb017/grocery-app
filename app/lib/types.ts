export type ProductT = {
  id: string;
  name: string;
  price: number;
  image_url: string;
  category: string | null;
  supplier: string | null;
  description: string | null;
  discount: number | null;
};
