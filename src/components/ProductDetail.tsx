import type { Product } from "../types/product";
import styles from './styles/ProductDetail.module.css';

interface Props {
  product: Product;
}

const ProductDetail = ({ product }: Props) => {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{product.ten}</h2>
      <p className={styles.info}><strong>Giá:</strong> {product.gia.toLocaleString()}đ</p>
      <p className={styles.info}><strong>Số lượng:</strong> {product.soLuong}</p>
      <p className={styles.info}><strong>Danh mục:</strong> {product.danhMuc}</p>
      {product.moTa && <p className={styles.description}>{product.moTa}</p>}
    </div>
  );
};

export default ProductDetail;
