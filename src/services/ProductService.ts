import { safeParse } from "valibot";
import type { Product, ProductData } from "../types";
import { DraftProductSchema, ProductSchema, ProductsSchema } from "../schemas";
import axios from "axios";
import { pipe, number, string, parse, transform } from "valibot";
import { toBoolean } from "../utils";

export const addProduct = async (data: ProductData) => {
  try {
    const result = safeParse(DraftProductSchema, {
      name: data.name,
      price: +data.price,
    });
    if (result.success) {
      const url = "api/products";
      await axios.post(`${import.meta.env.VITE_API_URL}/${url}`, {
        name: result.output.name,
        price: result.output.price,
      });
    } else {
      throw new Error("Datos no validos");
    }
  } catch (error) {
    console.log(error);
  }
};

export const getProducts = async () => {
  try {
    const url = "api/products";
    const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/${url}`);
    const result = safeParse(ProductsSchema, data.data);
    if (result.success) {
      return result.output;
    } else {
      throw new Error("Hubo un error...");
    }
  } catch (error) {
    console.log(error);
  }
};

export const getProductById = async (id: Product["id"]) => {
  try {
    const url = "api/products";
    const { data } = await axios.get(
      `${import.meta.env.VITE_API_URL}/${url}/${id}`,
    );
    const result = safeParse(ProductSchema, data.data);
    if (result.success) {
      return result.output;
    } else {
      throw new Error("Hubo un error...");
    }
  } catch (error) {
    console.log(error);
  }
};

export const updateProduct = async (data: ProductData, id: Product["id"]) => {
  const numberSchema = pipe(string(), transform(Number), number());
  try {
    const reuslt = safeParse(ProductSchema, {
      id,
      name: data.name,
      price: parse(numberSchema, data.price),
      availability: toBoolean(data.availability.toString()),
    });
    if (reuslt.success) {
      const url = "api/products";
      await axios.put(
        `${import.meta.env.VITE_API_URL}/${url}/${id}`,
        reuslt.output,
      );
    }
  } catch (error) {
    console.log(error);
  }
};

export const deleteProduct = async (id: Product["id"]) => {
  try {
    const url = "api/products";
    await axios.delete(`${import.meta.env.VITE_API_URL}/${url}/${id}`);
  } catch (error) {
    console.log(error);
  }
};

export const updateProductAvailability = async (id: Product["id"]) => {
  try {
    const url = "api/products";
    await axios.patch(`${import.meta.env.VITE_API_URL}/${url}/${id}`);
  } catch (error) {
    console.log(error);
  }
};
