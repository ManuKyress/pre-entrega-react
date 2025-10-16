import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Productos.module.css'

const Productos = ({ agregarProducto }) => {
  
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const URL = 'https://fakestoreapi.com/products';

  useEffect(() => {
    fetch(URL)
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        setProductos(datos);
        setCargando(false);
      })
      .catch((error) => {
        setError('Error al cargar los productos');
        setCargando(false);
      })
  },[]);

  if (cargando) return <div className={styles.mensajeCarga}>Cargando productos...</div>;
  if (error) return <div className={styles.mensajeError}>{error}</div>;

  return(
    <div className={styles.contenedorProductos}>
      <h2 className={styles.titulo}>Nuestros Productos</h2>
      <ul className={styles.listaProductos}>
        {productos.map((producto) => (
          <li key={producto.id} className={styles.tarjetaProducto}>
            <img 
              src={producto.image} 
              className={styles.imagenProducto}
              alt={producto.title}
            />
            <p className={styles.tituloProducto}>{producto.title}</p>
            <p className={styles.precioProducto}>{producto.price}$</p>
            
            <button 
              onClick={() => agregarProducto(producto)}
              className={styles.botonAgregar}
            >
              Agregar
            </button>
            
            <Link 
              to={`/productos/${producto.id}`}
              className={styles.enlaceDetalles}
            >
              Detalles
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Productos;