import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CategorySelector = ({ selectedCategory, onCategoryChange, error }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const categories = [
    { id: 'fruits', name: 'Fruits', icon: 'Apple', color: 'bg-red-100 text-red-700' },
    { id: 'vegetables', name: 'Vegetables', icon: 'Carrot', color: 'bg-green-100 text-green-700' },
    { id: 'dairy', name: 'Dairy', icon: 'Milk', color: 'bg-blue-100 text-blue-700' },
    { id: 'meat', name: 'Meat & Seafood', icon: 'Fish', color: 'bg-orange-100 text-orange-700' },
    { id: 'pantry', name: 'Pantry', icon: 'Package', color: 'bg-yellow-100 text-yellow-700' },
    { id: 'beverages', name: 'Beverages', icon: 'Coffee', color: 'bg-purple-100 text-purple-700' },
    { id: 'snacks', name: 'Snacks', icon: 'Cookie', color: 'bg-pink-100 text-pink-700' },
    { id: 'frozen', name: 'Frozen Foods', icon: 'Snowflake', color: 'bg-cyan-100 text-cyan-700' },
    { id: 'bakery', name: 'Bakery', icon: 'Croissant', color: 'bg-amber-100 text-amber-700' },
    { id: 'other', name: 'Other', icon: 'ShoppingCart', color: 'bg-gray-100 text-gray-700' }
  ];

  const selectedCategoryData = categories?.find(cat => cat?.id === selectedCategory);

  const handleCategorySelect = (categoryId) => {
    onCategoryChange(categoryId);
    setIsExpanded(false);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-foreground">
        Category <span className="text-error">*</span>
      </label>
      {/* Selected Category Display */}
      <div 
        className={`border rounded-lg p-4 cursor-pointer transition-colors duration-150 ${
          error ? 'border-error' : 'border-border hover:border-primary'
        }`}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {selectedCategoryData ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${selectedCategoryData?.color}`}>
                <Icon name={selectedCategoryData?.icon} size={20} />
              </div>
              <span className="font-medium text-foreground">{selectedCategoryData?.name}</span>
            </div>
            <Icon 
              name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
              size={20} 
              className="text-muted-foreground" 
            />
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Select a category</span>
            <Icon 
              name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
              size={20} 
              className="text-muted-foreground" 
            />
          </div>
        )}
      </div>
      {/* Category Options */}
      {isExpanded && (
        <div className="border border-border rounded-lg bg-card shadow-lg max-h-64 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 p-2">
            {categories?.map((category) => (
              <div
                key={category?.id}
                className={`p-3 rounded-lg cursor-pointer transition-colors duration-150 hover:bg-muted ${
                  selectedCategory === category?.id ? 'bg-primary text-primary-foreground' : ''
                }`}
                onClick={() => handleCategorySelect(category?.id)}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    selectedCategory === category?.id ? 'bg-white/20' : category?.color
                  }`}>
                    <Icon 
                      name={category?.icon} 
                      size={18} 
                      color={selectedCategory === category?.id ? 'white' : 'currentColor'}
                    />
                  </div>
                  <span className="text-sm font-medium">{category?.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {error && (
        <p className="text-sm text-error mt-1">{error}</p>
      )}
    </div>
  );
};

export default CategorySelector;