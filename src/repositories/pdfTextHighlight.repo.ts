import { Prisma } from '@prisma/client';
import { prisma } from '../config/database';

export async function findPdfTextHighlight(
  userId: number,
  businessId: number,
  contentId: number
): Promise<Prisma.JsonValue | null> {
  const record = await prisma.pdfTextHighlight.findUnique({
    where: {
      userId_businessId_contentId: { userId, businessId, contentId },
    },
    select: { data: true },
  });
  return record?.data ?? null;
}

export async function savePdfTextHighlight(
  userId: number,
  businessId: number,
  contentId: number,
  data: Prisma.InputJsonValue
): Promise<void> {
  await prisma.pdfTextHighlight.upsert({
    where: {
      userId_businessId_contentId: { userId, businessId, contentId },
    },
    create: { userId, businessId, contentId, data },
    update: { data },
  });
}

export async function deletePdfTextHighlight(
  userId: number,
  businessId: number,
  contentId: number
): Promise<void> {
  await prisma.pdfTextHighlight.deleteMany({
    where: { userId, businessId, contentId },
  });
}
