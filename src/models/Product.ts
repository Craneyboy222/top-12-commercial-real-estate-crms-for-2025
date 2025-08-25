import prisma from '../lib/database';

export const getCrmById = async (id: string) => {
  return prisma.crm.findUnique({
    where: { id },
  });
};

export const createCrm = async (data: { name: string; features: string; pricing: string; websiteUrl: string; }) => {
  return prisma.crm.create({
    data,
  });
};