import Header from './components/Header';
import Inicio from './pages/Inicio';
import Nosotros from './pages/Nosotros';
import Carrito from './components/Carrito';
import { Routes, Route } from 'react-router-dom';
import ProductoDetalle from './pages/ProductoDetalle';
import Footer from './components/Footer';
import Tecnologia from './pages/Tecnologia';


function App() {

  return (
    <>
      <Header/>
        <Routes> 
        <Route path='/' element={<Inicio />}/> 
        <Route path='/Nosotros' element={<Nosotros />}/> 
        <Route path='/tecnologia' element={<Tecnologia />}/> 
        <Route path='/productos/:id' element={<ProductoDetalle />}/>
        <Route path='./components/carrito' element={<Carrito />}/>
      </Routes> 
      <Footer/>     
    </>
  )
}

export default App