import NavBar from './NavBar';
import styles from './Header.module.css';
import UserIcon from '../assets/UserIcon';
import BagIcon from '../assets/BagIcon';
import { Link } from 'react-router-dom';

const Header = ({contadorEnCarrito}) => {
  
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        GHOST
      </div>
      <div className={styles.navbarContainer}>
        <NavBar/>
      </div>
      <div className={styles.iconsContainer}>
        <div className={styles.icono}>
          <UserIcon />
        </div>
        <div className={styles.iconoDeCarrito}>
          <Link to="/carrito">
          <BagIcon className={styles.icono} />
          {contadorEnCarrito > 0 && (
            <span className={styles.contadorDeCarrito}>
              {contadorEnCarrito}
            </span>
          )}
          </Link>
          
        </div>
      </div>
    </header>   
  );
};

export default Header;