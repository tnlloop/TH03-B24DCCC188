import { useState } from "react";
import { useProducts } from "../context/ProductContext";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";
import type { Product, Category } from "../types/product";
import styles from './styles/HomePage.module.css';

const HomePage = () => {
  const { state } = useProducts();

  const [keyword, setKeyword] = useState<string>("");
  const [category, setCategory] = useState<Category | "">(""); 
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(999_999_999);

  const [page, setPage] = useState<number>(1);
  const perPage = 6;

  const filtered = state.products.filter(
    (p: Product) =>
      p.ten.toLowerCase().includes(keyword.toLowerCase()) &&
      (category ? p.danhMuc === category : true) &&
      p.gia >= minPrice &&
      p.gia <= maxPrice
  );

  const totalPage = Math.ceil(filtered.length / perPage);
  const start = (page - 1) * perPage;
  const currentProducts = filtered.slice(start, start + perPage);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Danh sách sản phẩm</h1>

      <SearchBar keyword={keyword} setKeyword={setKeyword} />
      <FilterBar
        category={category}
        setCategory={setCategory}
        minPrice={minPrice}
        maxPrice={maxPrice}
        setMinPrice={setMinPrice}
        setMaxPrice={setMaxPrice}
      />

      <ProductList products={currentProducts} />

      <Pagination current={page} total={totalPage} onChange={setPage} />
    </div>
  );
};

export default HomePage;
