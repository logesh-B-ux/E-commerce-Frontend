import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CategoryModal = ({ isOpen, onClose, onSave, category = null, existingCategories = [] }) => {
  const [formData, setFormData] = useState({
    name: '',
    color: '#3B82F6',
    icon: '',
    description: ''
  });
  const [errors, setErrors] = useState({});

  const predefinedColors = [
    '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
    '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1'
  ];

  const availableIcons = [
    'Apple', 'Carrot', 'Milk', 'Beef', 'Fish', 'Bread',
    'Cookie', 'Coffee', 'Wine', 'ShoppingCart', 'Package',
    'Heart', 'Star', 'Home', 'Car', 'Plane'
  ];

  useEffect(() => {
    if (category) {
      setFormData({
        name: category?.name || '',
        color: category?.color || '#3B82F6',
        icon: category?.icon || '',
        description: category?.description || ''
      });
    } else {
      setFormData({
        name: '',
        color: '#3B82F6',
        icon: '',
        description: ''
      });
    }
    setErrors({});
  }, [category, isOpen]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Category name is required';
    } else if (formData?.name?.trim()?.length < 2) {
      newErrors.name = 'Category name must be at least 2 characters';
    } else {
      // Check for duplicate names (excluding current category if editing)
      const isDuplicate = existingCategories?.some(cat => 
        cat?.name?.toLowerCase() === formData?.name?.trim()?.toLowerCase() && 
        (!category || cat?.id !== category?.id)
      );
      if (isDuplicate) {
        newErrors.name = 'A category with this name already exists';
      }
    }

    if (!formData?.color) {
      newErrors.color = 'Please select a color';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSave({
        ...formData,
        name: formData?.name?.trim(),
        id: category?.id || Date.now()?.toString()
      });
      onClose();
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-card border border-border rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">
            {category ? 'Edit Category' : 'Add New Category'}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
            className="h-8 w-8"
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Category Name */}
          <Input
            label="Category Name"
            type="text"
            placeholder="Enter category name"
            value={formData?.name}
            onChange={(e) => handleInputChange('name', e?.target?.value)}
            error={errors?.name}
            required
          />

          {/* Color Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Category Color <span className="text-error">*</span>
            </label>
            <div className="grid grid-cols-5 gap-2">
              {predefinedColors?.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => handleInputChange('color', color)}
                  className={`w-10 h-10 rounded-lg border-2 transition-all duration-150 ${
                    formData?.color === color 
                      ? 'border-foreground scale-110' 
                      : 'border-border hover:border-muted-foreground'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            {errors?.color && (
              <p className="text-sm text-error">{errors?.color}</p>
            )}
          </div>

          {/* Icon Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Category Icon (Optional)
            </label>
            <div className="grid grid-cols-8 gap-2 max-h-32 overflow-y-auto">
              <button
                type="button"
                onClick={() => handleInputChange('icon', '')}
                className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center transition-all duration-150 ${
                  !formData?.icon 
                    ? 'border-foreground bg-muted' 
                    : 'border-border hover:border-muted-foreground'
                }`}
              >
                <Icon name="X" size={16} className="text-muted-foreground" />
              </button>
              {availableIcons?.map((iconName) => (
                <button
                  key={iconName}
                  type="button"
                  onClick={() => handleInputChange('icon', iconName)}
                  className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center transition-all duration-150 ${
                    formData?.icon === iconName 
                      ? 'border-foreground bg-muted' 
                      : 'border-border hover:border-muted-foreground'
                  }`}
                >
                  <Icon name={iconName} size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Description (Optional)
            </label>
            <textarea
              placeholder="Enter category description"
              value={formData?.description}
              onChange={(e) => handleInputChange('description', e?.target?.value)}
              className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              rows={3}
            />
          </div>

          {/* Preview */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Preview</label>
            <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
              <div 
                className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                style={{ backgroundColor: formData?.color }}
              />
              <span className="font-medium text-foreground">
                {formData?.name || 'Category Name'}
              </span>
              {formData?.icon && (
                <Icon name={formData?.icon} size={16} className="text-muted-foreground" />
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              className="flex-1"
            >
              {category ? 'Update Category' : 'Create Category'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CategoryModal;