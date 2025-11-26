import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../context/ProductContext";
import styles from './styles/AddProductPage.module.css'; 

const AddProductPage = () => {
  const { dispatch } = useProducts();
  const navigate = useNavigate();

  const handleAdd = (product: any) => {
    dispatch({ type: "ADD", payload: product });
    navigate("/");
  };

  return (
    <div className={styles.page}>
      <h2 className={styles.title}>Thêm sản phẩm</h2>
      <ProductForm onSubmit={handleAdd} />
    </div>
  );
};

export default AddProductPage;
