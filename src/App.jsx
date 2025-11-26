
import './App.css';
import Home from "./pages/Home";
import AuthPage from './pages/AuthPage';
import Counter from './pages/Counter';
import { Route, Routes } from 'react-router-dom';
import ProductPage from './pages/ProductPage';
import Error from './pages/Error';
import Products from './pages/Products';
import SingleProductPage from './pages/SingleProductPage';
import Testimonial from './components/Testimonial';
import { UserProvider } from './Context/UserContext';
import { AuthProvider } from './Context/AuthContext';
import Upload from './pages/Upload';
function App() {
  

  return(
    <div>
    <AuthProvider>
       <UserProvider>
       <Routes>
        <Route path='/' index element={<Home />}/>
        <Route path='/auth' element={<AuthPage/>} />
        <Route path='/About' element={<aboutPage />}/>
        <Route path='/Counter' element={<Counter/>}/>
        <Route path='/ProductPage' element={<ProductPage/>}/>
        <Route path='*' element={<Error/>}/>
        <Route path='products' element={<Products/>}/>
        <Route path='products/:id' element={<SingleProductPage/>}/>
        <Route path='Testimonial' element={<Testimonial/>}/>
        <Route path='upload' element={<Upload/>}/>
      </Routes>
     </UserProvider>
    </AuthProvider>
 
</div>
  ) 

  
}

export default App
