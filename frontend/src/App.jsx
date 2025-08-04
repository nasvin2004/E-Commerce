import React from 'react';
import  Register  from './components/Register';
import Login from './components/Login'
import Category from './components/Category'
import { BrowserRouter, Route, RouterProvider, Routes } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AllProduct from './components/Allproduct';
import Product from './components/Product';
import SearchResults from './components/SearchResults';
function App() {
  return (
     <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/category" element={<Category />}></Route>
        <Route path="/product/category/:id" element={<Product />}></Route>
        <Route path="/product/all" element={<AllProduct />} />
        <Route path="/search" element={<SearchResults />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;