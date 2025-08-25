import Redis from 'ioredis';

const redis = new Redis();

export const setCache = async (key: string, value: any, expiry: number = 3600) => {
  await redis.set(key, JSON.stringify(value), 'EX', expiry);
};

export const getCache = async (key: string) => {
  const cachedData = await redis.get(key);
  return cachedData ? JSON.parse(cachedData) : null;
};

export const deleteCache = async (key: string) => {
  await redis.del(key);
};

export default redis;