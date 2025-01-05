import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import Home from './components/Home/Home';
import Header from './components/Header/Header';
import CategoryList from './components/Category/CategoryList';
import CategoryForm from './components/Category/CategoryForm';
import ProductList from './components/Product/ProductList';
import ProductForm from './components/Product/ProductForm';
import PrivateRoute from './components/PrivateRoute';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <div className="form-container">
          <Routes>
            
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />

            
            <Route
              path="/home"
              element={<PrivateRoute element={<Home />} />}
            />

            <Route path="/category" element={<PrivateRoute element={<CategoryList />} />} />
            <Route path="/category/add" element={<PrivateRoute element={<CategoryForm />} />} />
            <Route path="/category/edit/:categoryId" element={<PrivateRoute element={<CategoryForm />} />} />

           
            <Route path="/product" element={<PrivateRoute element={<ProductList />} />} />
            <Route path="/product/add/:categoryId" element={<PrivateRoute element={<ProductForm />} />} />
            <Route path="/product/edit/:productId" element={<PrivateRoute element={<ProductForm />} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
