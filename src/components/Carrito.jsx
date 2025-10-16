import styles from './Carrito.module.css'; 

const Carrito = ({ productosEnCarrito, productosEliminados }) => {
    
    if (productosEnCarrito.length === 0) {
        return (
            <div className={styles.contenedorCarrito}>
                <h2 className={styles.titulo}>Carrito</h2>
                <p className={styles.carritoVacio}>Tu carrito está vacío.</p>
            </div>
        );
    }
    
    return (
        <div className={styles.contenedorCarrito}>
            <h2 className={styles.titulo}>Productos en tu Carrito</h2>
            
            {productosEnCarrito.map((producto, indice) => (
                <div key={indice} className={styles.itemCarrito}>
                    <div className={styles.detalleProducto}>
                        <img 
                            src={producto.image} 
                            alt={producto.title} 
                            className={styles.imagenProducto}
                        />
                        <p className={styles.textoProducto}>
                            {producto.title} : *{producto.price}$*
                        </p>
                    </div>
                    
                    <button 
                        onClick={() => productosEliminados(indice)}
                        className={styles.botonEliminar}
                    >
                        Eliminar
                    </button>
                </div>
            ))}
        </div>
    );
};

export default Carrito;