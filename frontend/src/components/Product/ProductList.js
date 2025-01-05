import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import ProductForm from './ProductForm';
import './product.css';

const ProductList = ({ pagination, setPagination, onProductChange }) => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null); 

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('/listProducts', {
          params: {
            page: pagination.currentPage,
            limit: pagination.limit,
          },
        });
        const { data, currentPage, totalPages, totalCount } = response.data.results;
        setProducts(data);
        setPagination({
          currentPage,
          totalPages,
          totalCount,
          limit: pagination.limit,
        });
      } catch (err) {
        setError('Failed to load products');
        console.error(err);
      }
    };

    fetchProducts();
  }, [pagination.currentPage, pagination.limit, setPagination]);

  const handleAddProduct = async (productData) => {
    try {
      const response = await axios.post('/addProduct', productData);
      setSelectedProduct(null); 
      setProducts([response.data, ...products]); 
      onProductChange();  
      alert('Product added successfully');
    } catch (err) {
      setError('Failed to add product');
      console.error(err);
    }
  };

  const handleUpdateProduct = async (productData) => {
    try {
      await axios.post(`/updateProduct/${selectedProduct.id}`, productData);
      setSelectedProduct(null); 
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === selectedProduct.id ? { ...product, ...productData } : product
        )
      );
      onProductChange();  
      alert('Product updated successfully');
    } catch (err) {
      setError('Failed to update product');
      console.error(err);
    }
  };

  const handleDeleteProduct = async (productId) => {
    try {
      await axios.delete(`/deleteProduct/${productId}`);
      setProducts(products.filter(product => product.id !== productId)); 
      onProductChange();  
      alert('Product deleted successfully');
    } catch (err) {
      setError('Failed to delete product');
      console.error(err);
    }
  };

  const handleCancel = () => {
    setSelectedProduct(null);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pagination.totalPages) return;
    setPagination({ ...pagination, currentPage: newPage });
  };

  return (
    <div>
      <h2>Product List</h2>
      {error && <div className="error">{error}</div>}

      <ul>
        {products.length > 0 ? (
          products.map((product) => (
            <li key={product.id}>
              <h3>{product.product_name}</h3>
              <p>Price: ${product.price}</p>
              <p>Product ID: {product.category_id}</p>
              <p>Product Name: {product.name}</p>

              <button onClick={() => setSelectedProduct(product)}>Edit</button>
              <button onClick={() => handleDeleteProduct(product.id)}>Delete</button>
            </li>
          ))
        ) : (
          <p>No products available</p>
        )}
      </ul>

      <div className="pagination-controls">
        <button
          onClick={() => handlePageChange(pagination.currentPage - 1)}
          disabled={pagination.currentPage <= 1}
        >
          Previous
        </button>
        <span>Page {pagination.currentPage} of {pagination.totalPages}</span>
        <button
          onClick={() => handlePageChange(pagination.currentPage + 1)}
          disabled={pagination.currentPage >= pagination.totalPages}
        >
          Next
        </button>
      </div>

      {selectedProduct ? (
        <ProductForm product={selectedProduct} onSubmit={handleUpdateProduct} onCancel={handleCancel} />
      ) : (
        <ProductForm product={null} onSubmit={handleAddProduct} onCancel={handleCancel} />
      )}
    </div>
  );
};

export default ProductList;
