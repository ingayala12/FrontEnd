import { Link, useLoaderData, type ActionFunctionArgs } from "react-router-dom";
import {
  getProducts,
  updateProductAvailability,
} from "../services/ProductService";
import type { Product } from "../types";
import { ProductDetails } from "../components/ProductDetails";

export const loader = async () => {
  const products = await getProducts();
  return products;
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const data = Object.fromEntries(await request.formData());
  await updateProductAvailability(+data.id);
};

export const Products = () => {
  const products = useLoaderData() as Product[];

  return (
    <>
      <div className="md:flex justify-between items-center">
        <h2 className="text-4xl font-black text-slate-500">Productos</h2>
        <Link
          to="productos/nuevo"
          className="bg-indigo-600 hover:bg-indigo-500 shadow-md transition-colors duration-300 p-2 rounded-md inline-block mt-2 md:mt-0 text-white font-bold text-sm"
        >
          Agregar Producto
        </Link>
      </div>
      <div className="p-2">
        <table className="w-full mt-5 table-auto">
          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="p-2">Producto</th>
              <th className="p-2">Precio</th>
              <th className="p-2">Disponibilidad</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <ProductDetails key={product.id} product={product} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};
