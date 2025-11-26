import type { Category } from "../types/product";
import styles from './styles/FilterBar.module.css';

interface Props {
  category: Category | ""; 
  setCategory: (v: Category | "") => void;
  minPrice: number;
  maxPrice: number;
  setMinPrice: (n: number) => void;
  setMaxPrice: (n: number) => void;
}

const categories: Category[] = ["Điện tử", "Quần áo", "Đồ ăn", "Sách", "Khác"];

const FilterBar = ({ category, setCategory, minPrice, maxPrice, setMinPrice, setMaxPrice }: Props) => {
  return (
    <div className={styles.container}>
      <select
        className={styles.select}
        value={category}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
          setCategory(e.target.value as Category | "")
        }
      >
        <option value="">Tất cả danh mục</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <input
        className={styles.input}
        type="number"
        placeholder="Giá min"
        value={minPrice}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMinPrice(Number(e.target.value))}
      />

      <input
        className={styles.input}
        type="number"
        placeholder="Giá max"
        value={maxPrice}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMaxPrice(Number(e.target.value))}
      />
    </div>
  );
};

export default FilterBar;
