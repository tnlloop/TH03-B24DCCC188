import { useState } from "react";
import type { Product, Category } from "../types/product";
import styles from './styles/ProductForm.module.css';

interface Props {
  initialData?: Product;
  onSubmit: (p: Product) => void;
}

const categories: Category[] = ["Điện tử", "Quần áo", "Đồ ăn", "Sách", "Khác"];

const ProductForm = ({ initialData, onSubmit }: Props) => {
  const [ten, setTen] = useState(initialData?.ten || "");
  const [danhMuc, setDanhMuc] = useState<Category | "">(initialData?.danhMuc || "");
  const [gia, setGia] = useState(initialData?.gia || 0);
  const [soLuong, setSoLuong] = useState(initialData?.soLuong || 0);
  const [moTa, setMoTa] = useState(initialData?.moTa || "");
  const [err, setErr] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (ten.length < 3) return setErr("Tên phải ≥ 3 ký tự");
    if (gia <= 0) return setErr("Giá phải > 0");
    if (soLuong <= 0) return setErr("Số lượng phải > 0");
    if (!danhMuc) return setErr("Chọn danh mục!");

    onSubmit({
      id: initialData?.id || Date.now(),
      ten,
      danhMuc: danhMuc as Category,
      gia,
      soLuong,
      moTa,
    });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {err && <p className={styles.error}>{err}</p>}

      <input
        className={styles.input}
        value={ten}
        onChange={(e) => setTen(e.target.value)}
        placeholder="Tên sản phẩm"
      />

      <select
        className={styles.select}
        value={danhMuc}
        onChange={(e) => setDanhMuc(e.target.value as Category | "")}
      >
        <option value="">-- Chọn danh mục --</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <input
        className={styles.input}
        type="number"
        value={gia}
        onChange={(e) => setGia(Number(e.target.value))}
        placeholder="Giá"
      />

      <input
        className={styles.input}
        type="number"
        value={soLuong}
        onChange={(e) => setSoLuong(Number(e.target.value))}
        placeholder="Số lượng"
      />

      <textarea
        className={styles.textarea}
        value={moTa}
        onChange={(e) => setMoTa(e.target.value)}
        placeholder="Mô tả"
      />

      <button className={styles.button} type="submit">Lưu</button>
    </form>
  );
};

export default ProductForm;
