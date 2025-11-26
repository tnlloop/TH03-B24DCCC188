import ProductCard from "./ProductCard";
import type { Product } from "../types/product";
import styles from './styles/ProductList.module.css';

interface Props {
  products: Product[];
}

const ProductList = ({ products }: Props) => {
  return (
    <div className={styles.grid}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
};

export default ProductList;
