import prisma from "@/app/lib/prisma";

export async function findAllProducts() {
  return prisma.product.findMany({
    include: {
      category: true,
    },
  });
}

export async function findProductById(id: number) {
  return prisma.product.findUnique({
    where: { id },
    include: {
      category: true,
    },
  });
}
export async function findProductsByCategoryId(categoryId: number) {
  return prisma.product.findMany({
    where: { categoryId },
    include: {
      category: true,
    },
  });
}
