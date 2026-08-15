import fs from "node:fs/promises";
import { PrismaClient } from "@prisma/client";
import { importContent } from "@/lib/content";

const prisma = new PrismaClient();

async function main() {
  const file = process.argv[2];
  if (!file) {
    throw new Error("Usage: npm run import:json -- ./content.json");
  }
  const raw = JSON.parse(await fs.readFile(file, "utf8"));
  const payloads = Array.isArray(raw) ? raw : [raw];
  for (const payload of payloads) {
    const item = await importContent(payload);
    console.log(`Imported ${item?.id}`);
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
