import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ isOpen, onClose, filters, onFiltersChange, categoryStats }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const categories = [
    'Fruits', 'Vegetables', 'Dairy', 'Meat', 'Bakery', 
    'Beverages', 'Snacks', 'Frozen', 'Pantry', 'Other'
  ];

  const stores = [
    'Walmart', 'Target', 'Kroger', 'Safeway', 'Whole Foods',
    'Costco', 'Trader Joes', 'Aldi', 'Other'
  ];

  const handleCategoryChange = (category, checked) => {
    const updatedCategories = checked
      ? [...localFilters?.categories, category]
      : localFilters?.categories?.filter(c => c !== category);
    
    setLocalFilters({
      ...localFilters,
      categories: updatedCategories
    });
  };

  const handleStoreChange = (store, checked) => {
    const updatedStores = checked
      ? [...(localFilters?.stores || []), store]
      : (localFilters?.stores || [])?.filter(s => s !== store);
    
    setLocalFilters({
      ...localFilters,
      stores: updatedStores
    });
  };

  const handleDateRangeChange = (field, value) => {
    setLocalFilters({
      ...localFilters,
      dateRange: {
        ...localFilters?.dateRange,
        [field]: value
      }
    });
  };

  const handlePriceRangeChange = (field, value) => {
    setLocalFilters({
      ...localFilters,
      priceRange: {
        ...localFilters?.priceRange,
        [field]: parseFloat(value) || 0
      }
    });
  };

  const applyFilters = () => {
    onFiltersChange(localFilters);
    onClose();
  };

  const resetFilters = () => {
    const emptyFilters = {
      categories: [],
      stores: [],
      dateRange: { start: '', end: '' },
      priceRange: { min: 0, max: 1000 }
    };
    setLocalFilters(emptyFilters);
    onFiltersChange(emptyFilters);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(price);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={onClose}
      />
      {/* Sidebar */}
      <div className={`fixed lg:sticky top-0 right-0 lg:right-auto h-full lg:h-auto w-80 bg-card border-l lg:border-l-0 lg:border-r border-border z-50 lg:z-auto transform transition-transform duration-300 ease-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
      }`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">Filters</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              iconName="X"
              className="lg:hidden"
            />
          </div>

          {/* Filter Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Date Range */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Date Range</h3>
              <div className="space-y-3">
                <Input
                  type="date"
                  label="From"
                  value={localFilters?.dateRange?.start}
                  onChange={(e) => handleDateRangeChange('start', e?.target?.value)}
                />
                <Input
                  type="date"
                  label="To"
                  value={localFilters?.dateRange?.end}
                  onChange={(e) => handleDateRangeChange('end', e?.target?.value)}
                />
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Price Range</h3>
              <div className="space-y-3">
                <Input
                  type="number"
                  label="Min Price"
                  placeholder="0.00"
                  value={localFilters?.priceRange?.min}
                  onChange={(e) => handlePriceRangeChange('min', e?.target?.value)}
                />
                <Input
                  type="number"
                  label="Max Price"
                  placeholder="1000.00"
                  value={localFilters?.priceRange?.max}
                  onChange={(e) => handlePriceRangeChange('max', e?.target?.value)}
                />
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Categories</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {categories?.map((category) => {
                  const stats = categoryStats?.[category];
                  return (
                    <div key={category} className="flex items-center justify-between">
                      <Checkbox
                        label={category}
                        checked={localFilters?.categories?.includes(category)}
                        onChange={(e) => handleCategoryChange(category, e?.target?.checked)}
                      />
                      {stats && (
                        <div className="text-xs text-muted-foreground">
                          {stats?.count} items • {formatPrice(stats?.total)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Stores */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Stores</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {stores?.map((store) => (
                  <Checkbox
                    key={store}
                    label={store}
                    checked={(localFilters?.stores || [])?.includes(store)}
                    onChange={(e) => handleStoreChange(store, e?.target?.checked)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-border space-y-2">
            <Button
              variant="default"
              fullWidth
              onClick={applyFilters}
            >
              Apply Filters
            </Button>
            <Button
              variant="outline"
              fullWidth
              onClick={resetFilters}
            >
              Reset All
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;