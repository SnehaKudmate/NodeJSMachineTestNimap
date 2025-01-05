import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import CategoryForm from './CategoryForm';

const CategoryList = ({ onCategoryChange }) => {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null); 

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('/listCategories');
        setCategories(response.data.results);
      } catch (err) {
        setError('Failed to load categories');
        console.error(err);
      }
    };

    fetchCategories();
  }, []);

  const handleAddCategory = async (categoryData) => {
    try {
      const response = await axios.post('/addCategory', categoryData);
      setCategories([response.data, ...categories]); 
      onCategoryChange(); 
      setSelectedCategory(null); 
      alert('Category added successfully');
    } catch (err) {
      setError('Failed to add category');
      console.error(err);
    }
  };

  const handleUpdateCategory = async (categoryData) => {
    try {
      await axios.post(`/updateCategory/${selectedCategory.id}`, categoryData);
      setCategories((prevCategories) =>
        prevCategories.map((category) =>
          category.id === selectedCategory.id ? { ...category, ...categoryData } : category
        )
      );
      onCategoryChange(); 
      setSelectedCategory(null); 
      alert('Category updated successfully');
    } catch (err) {
      setError('Failed to update category');
      console.error(err);
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    try {
      await axios.delete(`/deleteCategory/${categoryId}`);
      setCategories(categories.filter(category => category.id !== categoryId)); 
      onCategoryChange(); 
      alert('Category deleted successfully');
    } catch (err) {
      setError('Failed to delete category');
      console.error(err);
    }
  };

  const handleCancel = () => {
    setSelectedCategory(null); 
  };

  return (
    <div>
      <h2>Category List</h2>
      {error && <div className="error">{error}</div>}

      <ul>
        {categories.length > 0 ? (
          categories.map((category) => (
            <li key={category.id}>
              {category.name}
              <button onClick={() => setSelectedCategory(category)}>Edit</button>
              <button onClick={() => handleDeleteCategory(category.id)}>Delete</button>
            </li>
          ))
        ) : (
          <p>No categories available</p>
        )}
      </ul>

     
      {selectedCategory ? (
        <CategoryForm category={selectedCategory} onSubmit={handleUpdateCategory} onCancel={handleCancel} />
      ) : (
        <CategoryForm category={null} onSubmit={handleAddCategory} onCancel={handleCancel} />
      )}
    </div>
  );
};

export default CategoryList;
