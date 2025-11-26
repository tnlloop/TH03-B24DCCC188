import { useParams, useNavigate } from "react-router-dom";
import ProductDetail from "../components/ProductDetail";
import { useProducts } from "../context/ProductContext";
import type { Product } from "../types/product";
import styles from './styles/ProductDetailPage.module.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { state, dispatch } = useProducts();
  const navigate = useNavigate();

  const productId = id ? Number(id) : null;
  if (!productId || isNaN(productId)) return <p>ID sản phẩm không hợp lệ</p>;

  const product: Product | undefined = state.products.find(
    (p: Product) => p.id === productId
  );

  if (!product) return <p>Không tìm thấy sản phẩm</p>;

  const handleDelete = () => {
    if (confirm("Xóa sản phẩm này?")) {
      dispatch({ type: "DELETE", payload: product.id });
      navigate("/");
    }
  };

  return (
    <div className={styles.page}>
      <ProductDetail product={product} />

      <div className={styles.buttons}>
        <button
          className={styles.editBtn}
          onClick={() => navigate(`/edit/${product.id}`)}
        >
          Sửa
        </button>
        <button className={styles.deleteBtn} onClick={handleDelete}>
          Xóa
        </button>
      </div>
    </div>
  );
};

export default ProductDetailPage;
