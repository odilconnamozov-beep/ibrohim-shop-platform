
import { z } from "zod";

export const uuidSchema = z.string().uuid();

export const idSchema = z.string().trim().min(1).max(128);

export const moneySchema = z
  .number()
  .int()
  .nonnegative()
  .safe();

export const quantitySchema = z
  .number()
  .int()
  .positive()
  .max(10000);

export const phoneSchema = z
  .string()
  .trim()
  .min(5)
  .max(30);

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20)
});

export const searchSchema = z.object({
  query: z.string().trim().max(200).default("")
});

export type PaginationInput = z.infer<
  typeof paginationSchema
>;

export type SearchInput = z.infer<
  typeof searchSchema
>;
