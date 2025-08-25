import { PrismaClient } from '@prisma/client';

export async function seedReviews(prisma: PrismaClient) {
  await prisma.reviews.createMany({
    data: [
      { user_id: 'user-id-1', crm_id: 'crm-id-1', rating: 5, comment: 'Excellent CRM!' },
      { user_id: 'user-id-2', crm_id: 'crm-id-2', rating: 4, comment: 'Very good CRM with some minor issues.' }
    ],
    skipDuplicates: true
  });
}