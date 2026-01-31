import type { InferOutput } from "valibot";
import type { ProductSchema } from "../schemas";

export type ProductData = {
  [k: string]: FormDataEntryValue;
};

export type Product = InferOutput<typeof ProductSchema>;
