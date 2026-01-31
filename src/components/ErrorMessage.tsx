import type { PropsWithChildren } from "react";

export const ErrorMessage = ({ children }: PropsWithChildren) => {
  return (
    <p className="text-center mt-5 bg-red-200 p-2 text-red-800 font-bold text-sm">
      {children}
    </p>
  );
};
