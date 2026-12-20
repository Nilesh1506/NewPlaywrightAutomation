import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
  baseUrl: process.env.BASE_URL ?? 'https://www.amazon.in',
  headless: (process.env.HEADLESS ?? 'false').toLowerCase() === 'true',
};
 