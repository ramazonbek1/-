import React from 'react';
import './index.css';
import Header from './header';
import Product from './copanent/products';
import Category from './copanent/category'


function App() {
  return (
    <div>
      <Header />
         <Category/>
      <Product />
    </div>
  );
}

export default App;
