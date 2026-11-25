import prisma from "@/lib/prisma";

export async function GET() {
  const products = await prisma.product.findMany();

  return Response.json(products);
}

export async function POST(request: Request) {
  const body = await request.json();

  const product = await prisma.product.create({
    data: {
      name: body.name,
      description: body.description,
      technique: body.technique,
      width: body.width,
      height: body.height,
      price: body.price,
      stock: body.stock,
      image: body.image,
      categoryId: body.categoryId,
    },
  });
  return Response.json(product);
}
