import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.cake.createMany({
    data: [
      {
        name: "Chocolate Fudge",
        description: "Rich and moist chocolate fudge cake",
        price: 2500,
        available: true,
      },
      {
        name: "Red Velvet",
        description: "Classic red velvet with cream cheese frosting",
        price: 2800,
        available: true,
      },
      {
        name: "Black Forest",
        description: "Layers of chocolate sponge, whipped cream, and cherries",
        price: 3000,
        available: false,
      },
    ],
  });
}

main()
  .then(() => console.log("Database seeded"))
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
