import { PrismaClient } from '@prisma/client';

export async function seedCRMs(prisma: PrismaClient) {
  await prisma.cRMs.createMany({
    data: [
      { name: 'CRM Pro', features: 'Feature A, Feature B', pricing: '19.99', website_url: 'https://crmpro.com' },
      { name: 'CRM Expert', features: 'Feature X, Feature Y', pricing: '29.99', website_url: 'https://crmexpert.com' }
    ],
    skipDuplicates: true
  });
}