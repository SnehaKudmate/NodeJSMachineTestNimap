
import React, { useState, useEffect } from 'react';
import axios from '../api/axios';

const CategoryForm = ({ category, onSubmit, onCancel }) => {
  const [categoryData, setCategoryData] = useState({ name: '' });

  useEffect(() => {
    if (category) {
      setCategoryData({ name: category.name });
    }
  }, [category]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCategoryData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(categoryData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{category ? 'Edit Category' : 'Add Category'}</h3>
      <input
        required
        type="text"
        name="name"
        placeholder="Category Name"
        value={categoryData.name}
        onChange={handleChange}
      />
      <button type="submit">{category ? 'Update Category' : 'Add Category'}</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
};

export default CategoryForm;
