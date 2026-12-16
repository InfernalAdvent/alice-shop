import { getProducts } from "@/app/controllers/product.controller";

export async function GET() {
  return getProducts();
}
