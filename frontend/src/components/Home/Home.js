import React, { useState } from 'react';
import ProductList from '../Product/ProductList';
import CategoryList from '../Category/CategoryList';
import './Home.css';

const Home = () => {
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalCount: 0,
        limit: 5,
    });

    const [categoryChanged, setCategoryChanged] = useState(false);  
    const [productChanged, setProductChanged] = useState(false);    

   
    const handleProductChange = () => setProductChanged(!productChanged);
    const handleCategoryChange = () => setCategoryChanged(!categoryChanged);

    return (
        <div className="home-container">
            <h1 className="home-title">Welcome to the Home Page!</h1>
            <p className="home-subtitle">You are logged in.</p>

            <div className="product-category-container">
               
                <ProductList 
                    pagination={pagination} 
                    setPagination={setPagination} 
                    onProductChange={handleProductChange} 
                />

           
                <CategoryList 
                    onCategoryChange={handleCategoryChange}  
                />
            </div>
        </div>
    );
};

export default Home;
