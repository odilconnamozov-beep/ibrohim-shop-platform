
import { z } from "zod";

import {
  idSchema,
  moneySchema,
  quantitySchema
} from "./common.js";

export const productStatusSchema = z.enum([
  "draft",
  "active",
  "hidden",
  "archived"
]);

export const createProductSchema = z.object({
  name: z.string().trim().min(2).max(200),

  description: z.string().trim().max(10000).default(""),

  priceDirams: moneySchema,

  categoryId: idSchema,

  brandId: idSchema.optional(),

  images: z
    .array(z.string().url().max(2048))
    .max(20)
    .default([]),

  stock: quantitySchema.optional(),

  isDemo: z.boolean().default(false)
});

export const updateProductSchema = createProductSchema
  .partial()
  .extend({
    status: productStatusSchema.optional()
  });

export type CreateProductInput = z.infer<
  typeof createProductSchema
>;

export type UpdateProductInput = z.infer<
  typeof updateProductSchema
>;
