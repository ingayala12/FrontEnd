import { Outlet } from "react-router-dom";

export const Layout = () => {
  return (
    <>
      <header className="bg-slate-800">
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-white font-extrabold text-4xl">
            Administrador de Productos
          </h1>
        </div>
      </header>
      <main className="mt-10 p-10 max-w-5xl mx-auto bg-white shadow-lg">
        <Outlet />
      </main>
    </>
  );
};
