import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import './product.css'

const ProductForm = ({ product, onSubmit, onCancel }) => {
  const [productData, setProductData] = useState({
    product_name: '', 
    price: '',
    category_id: '', 
  });
  const [categories, setCategories] = useState([]);

 
  useEffect(() => {
    const fetchCategories = async () => {
      try {

        const response = await axios.get('/listCategories');
        setCategories(response.data.results);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };

    fetchCategories();

    if (product) {
      setProductData({
        product_name: product.product_name,
        price: product.price,
        category_id: product.category_id, 
      });
    }
  }, [product]); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prev) => ({ ...prev, [name]: value }));

  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { category_name, ...dataToSubmit } = productData;
    onSubmit(dataToSubmit); 
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{product ? 'Edit Product' : 'Add Product'}</h3>
      <input
        required
        type="text"
        name="product_name"
        placeholder="Product Name"
        value={productData.product_name}
        onChange={handleChange}
      />
      <input
        required
        type="number"
        name="price"
        placeholder="Price"
        value={productData.price}
        onChange={handleChange}
      />

     
      <select
        required
        name="category_id"
        value={productData.category_id}
        onChange={handleChange}
      >
        <option value="">Select Category</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>

      <button type="submit">{product ? 'Update Product' : 'Add Product'}</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
};

export default ProductForm;
