import type { ChangeEvent } from "react";
import styles from './styles/SearchBar.module.css';

interface Props {
  keyword: string;
  setKeyword: (v: string) => void;
}

const SearchBar = ({ keyword, setKeyword }: Props) => {
  return (
    <input
      className={styles.input}
      placeholder="Tìm kiếm sản phẩm..."
      value={keyword}
      onChange={(e: ChangeEvent<HTMLInputElement>) => setKeyword(e.target.value)}
    />
  );
};

export default SearchBar;
