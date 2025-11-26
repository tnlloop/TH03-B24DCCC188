import { useParams, useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../context/ProductContext";
import type { Product } from "../types/product";
import styles from './styles/EditProductPage.module.css'; 

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useProducts();

  const productId = Number(id);

  if (isNaN(productId)) return <p>ID sản phẩm không hợp lệ</p>;

  const product = state.products.find((p: Product) => p.id === productId);

  if (!product) return <p>Không tìm thấy sản phẩm</p>;

  const handleUpdate = (updated: Product) => {
    dispatch({ type: "UPDATE", payload: updated });
    navigate("/");
  };

  return (
    <div className={styles.page}>
      <h2 className={styles.title}>Chỉnh sửa sản phẩm</h2>
      <ProductForm initialData={product} onSubmit={handleUpdate} />
    </div>
  );
};

export default EditProductPage;
