import {
  Form,
  redirect,
  useFetcher,
  useNavigate,
  type ActionFunctionArgs,
} from "react-router-dom";
import type { Product } from "../types";
import { formatCurrency } from "../utils";
import { deleteProduct } from "../services/ProductService";

type ProductDetailsProps = {
  product: Product;
};

export const action = async ({ params }: ActionFunctionArgs) => {
  if (params.id !== undefined) {
    await deleteProduct(Number(params.id));
    return redirect("/");
  }
};

export const ProductDetails = ({ product }: ProductDetailsProps) => {
  const fetcher = useFetcher();
  const isAvailable = product.availability;
  const navigate = useNavigate();
  return (
    <tr className="border-b text-center">
      <td className="p-3 text-lg text-gray-800">{product.name}</td>
      <td className="p-3 text-lg text-gray-800">
        {formatCurrency(product.price)}
      </td>
      <td>
        <fetcher.Form method="POST">
          <button
            type="submit"
            name="id"
            value={product.id}
            className={`${isAvailable ? "text-black rounded-lg p-1 text-xs uppercase font-bold w-full border border-gray-300 hover:cursor-pointer" : "text-red-600 rounded-lg p-1 text-xs uppercase font-bold w-full border border-gray-300 hover:cursor-pointer"}`}
          >
            {isAvailable ? "Disponible" : "No Disponible"}
          </button>
        </fetcher.Form>
      </td>
      <td className="p-3 text-lg text-gray-800">
        <div className="flex items-center gap-2 justify-center">
          <button
            onClick={() => navigate(`productos/${product.id}/editar`)}
            className="cursor-pointer bg-indigo-600 hover:bg-indigo-500 transition-colors duration-300 px-3 py-1 text-xs font-bold text-white rounded-md"
          >
            Editar
          </button>
          <Form
            method="POST"
            action={`productos/${product.id}/eliminar`}
            onSubmit={(e) => {
              if (!confirm("Eliminar")) {
                e.preventDefault();
              }
            }}
          >
            <input
              className="cursor-pointer bg-red-600 hover:bg-red-500 transition-colors duration-300 px-3 py-1 text-xs font-bold text-white rounded-md"
              type="submit"
              value="Eliminar"
            />
          </Form>
        </div>
      </td>
    </tr>
  );
};
