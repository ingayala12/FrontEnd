import {
  Form,
  Link,
  redirect,
  useActionData,
  type ActionFunctionArgs,
} from "react-router-dom";
import { ErrorMessage } from "../components/ErrorMessage";
import { addProduct } from "../services/ProductService";
import { ProductForm } from "../components/ProductForm";

export const action = async ({ request }: ActionFunctionArgs) => {
  const data = Object.fromEntries(await request.formData());

  let error = "";
  if (Object.values(data).includes("")) {
    error = "Todos los campos son obligatorio";
  }

  if (error.length) {
    return error;
  }
  await addProduct(data);
  return redirect("/");
};

export const NewProduct = () => {
  const error = useActionData() as string;
  return (
    <>
      <div className="md:flex justify-between items-center">
        <h2 className="text-4xl font-black text-slate-500">
          Registrar Productos
        </h2>
        <Link
          to="/"
          className="bg-indigo-600 hover:bg-indigo-500 shadow-md transition-colors duration-300 p-2 rounded-md inline-block mt-2 md:mt-0 text-white font-bold text-sm"
        >
          Volver a Productos
        </Link>
      </div>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <Form method="POST" className="mt-10">
        <ProductForm/>
        <input
          type="submit"
          className="mt-5 w-full bg-indigo-600 hover:bg-indigo-500 transition-colors duration-300 p-2 text-white font-bold text-lg cursor-pointer rounded"
          value="Registrar Producto"
        />
      </Form>
    </>
  );
};
