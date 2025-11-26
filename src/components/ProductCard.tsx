import type { Product } from "../types/product";
import { useNavigate } from "react-router-dom";
import styles from './styles/ProductCard.module.css';

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const navigate = useNavigate();

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{product.ten}</h3>
      <p className={styles.info}>Giá: {product.gia.toLocaleString()}đ</p>
      <p className={styles.info}>Danh mục: {product.danhMuc}</p>
      <button className={styles.button} onClick={() => navigate(`/products/${product.id}`)}>
        Xem chi tiết
      </button>
    </div>
  );
};

export default ProductCard;
