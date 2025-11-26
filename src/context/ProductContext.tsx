import { createContext, useReducer, useContext } from "react";
import type { ReactNode } from "react";
import type { Product } from "../types/product";

import { initialProducts } from "../data/initialProducts";


type Action =
  | { type: "ADD"; payload: Product }
  | { type: "UPDATE"; payload: Product }
  | { type: "DELETE"; payload: number };

interface State {
  products: Product[];
}

interface ProductContextType {
  state: State;
  dispatch: React.Dispatch<Action>;
}
const ProductContext = createContext<ProductContextType | undefined>(undefined);

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD":
      return { products: [...state.products, action.payload] };

    case "UPDATE":
      return {
        products: state.products.map((p: Product) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };

    case "DELETE":
      return {
        products: state.products.filter((p: Product) => p.id !== action.payload),
      };

    default:
      return state;
  }
};

interface Props {
  children: ReactNode;
}

export const ProductProvider = ({ children }: Props) => {
  const [state, dispatch] = useReducer(reducer, { products: initialProducts });

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = (): ProductContextType => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
};
