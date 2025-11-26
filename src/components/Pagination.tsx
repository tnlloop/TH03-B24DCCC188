import styles from './styles/Pagination.module.css';

interface Props {
  current: number;
  total: number;
  onChange: (page: number) => void;
}

const Pagination = ({ current, total, onChange }: Props) => {
  if (total <= 1) return null;

  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <div className={styles.container}>
      <button
        className={styles.nav}
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
      >
        &laquo; Trước
      </button>

      {pages.map((p) => (
        <button
          key={p}
          className={`${styles.page} ${p === current ? styles.active : ''}`}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}

      <button
        className={styles.nav}
        disabled={current === total}
        onClick={() => onChange(current + 1)}
      >
        Sau &raquo;
      </button>
    </div>
  );
};

export default Pagination;
