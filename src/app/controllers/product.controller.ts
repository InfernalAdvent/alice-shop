import {
  findAllProducts,
  findProductById,
  findProductsByCategoryId,
} from "@/app/services/product.service";

export async function getProducts() {
  try {
    const products = await findAllProducts();

    return Response.json(products);
  } catch (error) {
    console.error(error);

    return Response.json(
      { message: "Erreur lors de la récupération des produits" },
      { status: 500 },
    );
  }
}

export async function getProductById(id: number) {
  try {
    const product = await findProductById(id);

    return Response.json(product);
  } catch (error) {
    console.error(error);

    return Response.json(
      { message: "Erreur lors de la récupération du produit" },
      { status: 500 },
    );
  }
}

export async function getProductsByCategoryId(categoryId: number) {
  try {
    const products = await findProductsByCategoryId(categoryId);
    return Response.json(products);
  } catch (error) {
    console.error(error);
    return Response.json(
      { message: "Erreur lors de la récupération des produits par catégorie" },
      { status: 500 },
    );
  }
}
