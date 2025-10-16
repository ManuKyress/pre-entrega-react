import { Link } from "react-router-dom";
import styles from './NavBar.module.css';
import { NavLink } from "react-router-dom";

const NavBar = () => {

  const getLinkClassName = ({ isActive }) => {

    return isActive
        ? `${styles.link} ${styles.activo}`
        : styles.link;

  }

  return(
    <nav>
      <ul className={styles.lista}>
        <li className={styles.item}>
          <NavLink to="/" className={getLinkClassName}>Inicio</NavLink>
          <NavLink to="/Nosotros" className={getLinkClassName}>Nosotros</NavLink>
          <NavLink to="/tecnologia" className={getLinkClassName}>Tecnologia</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;