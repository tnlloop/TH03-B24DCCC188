import { NavLink } from "react-router-dom";
import styles from './styles/Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>MyStore</div>
      <ul className={styles.navLinks}>
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? styles.active : ''}>
            Trang chủ
          </NavLink>
        </li>
        <li>
          <NavLink to="/add" className={({ isActive }) => isActive ? styles.active : ''}>
            Thêm sản phẩm
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
