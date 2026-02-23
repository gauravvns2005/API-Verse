import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home/Home'
import Footer from './components/Footer/Footer'
import Weather from './pages/Weather/Weather'
import Store from './pages/Store/Store'
import ProductDetail from './pages/ProductDetail/ProductDetail'
import Food from './pages/Food/Food'
import RecipeDetail from './pages/RecipeDetail/RecipeDetail'
import Movie from './pages/Movie/Movie'
import MovieDetail from './pages/MovieDetail/MovieDetail'
import Contact from './pages/Contact/Contact'
import About from './pages/About/About'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'

function App() {


  return (
    <BrowserRouter>
    <ScrollToTop/>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/weather' element={<Weather/>}/>
        <Route path='/store' element={<Store/>}/>
        <Route path='/product/:id' element={<ProductDetail/>}/>
        <Route path='/food' element={<Food/>}/>
        <Route path="/recipe/:id" element={<RecipeDetail/>}/>
        <Route path='/movie' element={<Movie/>}/>
        <Route path='/movie/:id' element={<MovieDetail/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/about' element={<About/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
