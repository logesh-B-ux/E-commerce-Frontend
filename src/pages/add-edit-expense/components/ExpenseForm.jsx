import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import CategorySelector from './CategorySelector';
import QuantitySelector from './QuantitySelector';
import StoreSelector from './StoreSelector';
import { formatIndianPrice } from '../../../utils';

const ExpenseForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const editingExpense = location?.state?.expense;
  const isEditing = !!editingExpense;

  const [formData, setFormData] = useState({
    itemName: '',
    quantity: 1,
    price: '',
    category: '',
    store: '',
    date: new Date()?.toISOString()?.split('T')?.[0],
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Mock previous items for autocomplete
  const previousItems = [
    'Bananas', 'Apples', 'Milk', 'Bread', 'Eggs', 'Chicken Breast', 
    'Ground Beef', 'Carrots', 'Onions', 'Tomatoes', 'Cheese', 'Yogurt',
    'Rice', 'Pasta', 'Olive Oil', 'Orange Juice', 'Spinach', 'Potatoes'
  ];

  useEffect(() => {
    if (isEditing && editingExpense) {
      setFormData({
        itemName: editingExpense?.itemName || '',
        quantity: editingExpense?.quantity || 1,
        price: editingExpense?.price?.toString() || '',
        category: editingExpense?.category || '',
        store: editingExpense?.store || '',
        date: editingExpense?.date || new Date()?.toISOString()?.split('T')?.[0],
        notes: editingExpense?.notes || ''
      });
    }
  }, [isEditing, editingExpense]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }

    // Handle item name autocomplete
    if (field === 'itemName') {
      if (value?.length > 0) {
        const filtered = previousItems?.filter(item =>
          item?.toLowerCase()?.includes(value?.toLowerCase())
        );
        setSuggestions(filtered?.slice(0, 5));
        setShowSuggestions(true);
      } else {
        setShowSuggestions(false);
      }
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setFormData(prev => ({ ...prev, itemName: suggestion }));
    setShowSuggestions(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.itemName?.trim()) {
      newErrors.itemName = 'Item name is required';
    }

    if (!formData?.quantity || formData?.quantity <= 0) {
      newErrors.quantity = 'Quantity must be greater than 0';
    }

    if (!formData?.price || parseFloat(formData?.price) <= 0) {
      newErrors.price = 'Price must be greater than 0';
    }

    if (!formData?.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData?.date) {
      newErrors.date = 'Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const expenseData = {
        ...formData,
        price: parseFloat(formData?.price),
        total: parseFloat(formData?.price) * formData?.quantity,
        id: isEditing ? editingExpense?.id : Date.now(),
        createdAt: isEditing ? editingExpense?.createdAt : new Date()?.toISOString(),
        updatedAt: new Date()?.toISOString()
      };

      // Store in localStorage (mock persistence)
      const existingExpenses = JSON.parse(localStorage.getItem('groceryExpenses') || '[]');
      
      if (isEditing) {
        const index = existingExpenses?.findIndex(exp => exp?.id === editingExpense?.id);
        if (index !== -1) {
          existingExpenses[index] = expenseData;
        }
      } else {
        existingExpenses?.push(expenseData);
      }
      
      localStorage.setItem('groceryExpenses', JSON.stringify(existingExpenses));

      // Navigate back to expense list
      navigate('/expense-list', { 
        state: { 
          message: isEditing ? 'Expense updated successfully!' : 'Expense added successfully!' 
        }
      });
    } catch (error) {
      console.error('Error saving expense:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Item Name with Autocomplete */}
      <div className="relative">
        <Input
          label="Item Name"
          type="text"
          value={formData?.itemName}
          onChange={(e) => handleInputChange('itemName', e?.target?.value)}
          placeholder="Enter item name"
          required
          error={errors?.itemName}
          onFocus={() => formData?.itemName && setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
        />
        
        {/* Autocomplete Suggestions */}
        {showSuggestions && suggestions?.length > 0 && (
          <div className="absolute z-10 w-full mt-1 bg-card border border-border rounded-lg shadow-lg max-h-48 overflow-y-auto">
            {suggestions?.map((suggestion, index) => (
              <div
                key={index}
                className="px-4 py-2 cursor-pointer hover:bg-muted transition-colors duration-150"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                {suggestion}
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Quantity and Price Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <QuantitySelector
          quantity={formData?.quantity}
          onQuantityChange={(value) => handleInputChange('quantity', value)}
          error={errors?.quantity}
        />
        
        <Input
          label="Price per Unit (₹)"
          type="number"
          value={formData?.price}
          onChange={(e) => handleInputChange('price', e?.target?.value)}
          placeholder="0.00"
          min="0"
          step="0.01"
          required
          error={errors?.price}
        />
      </div>
      {/* Category Selector */}
      <CategorySelector
        selectedCategory={formData?.category}
        onCategoryChange={(value) => handleInputChange('category', value)}
        error={errors?.category}
      />
      {/* Store and Date Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StoreSelector
          selectedStore={formData?.store}
          onStoreChange={(value) => handleInputChange('store', value)}
          error={errors?.store}
        />
        
        <Input
          label="Purchase Date"
          type="date"
          value={formData?.date}
          onChange={(e) => handleInputChange('date', e?.target?.value)}
          required
          error={errors?.date}
        />
      </div>
      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Notes (Optional)
        </label>
        <textarea
          value={formData?.notes}
          onChange={(e) => handleInputChange('notes', e?.target?.value)}
          placeholder="Add any additional notes about this purchase..."
          rows={3}
          className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
        />
      </div>
      {/* Total Display */}
      {formData?.price && formData?.quantity && (
        <div className="bg-muted rounded-lg p-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-muted-foreground">Total Amount:</span>
            <span className="text-lg font-bold text-foreground">
              {formatIndianPrice(parseFloat(formData?.price || 0) * formData?.quantity)}
            </span>
          </div>
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <Button
          type="submit"
          variant="default"
          loading={isSubmitting}
          iconName="Save"
          className="flex-1 order-2 sm:order-1"
        >
          {isEditing ? 'Update Expense' : 'Save Expense'}
        </Button>
        
        <Button
          type="button"
          variant="outline"
          onClick={handleCancel}
          disabled={isSubmitting}
          iconName="X"
          className="flex-1 order-1 sm:order-2"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default ExpenseForm;