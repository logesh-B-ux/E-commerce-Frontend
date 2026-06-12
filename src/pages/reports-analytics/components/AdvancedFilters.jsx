import React, { useState } from 'react';
import Button from '../../../components/ui/Button';

import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const AdvancedFilters = ({ isOpen, onToggle, onApplyFilters }) => {
  const [filters, setFilters] = useState({
    categories: [],
    priceRange: { min: '', max: '' },
    stores: [],
    paymentMethods: [],
    itemNames: '',
    minQuantity: '',
    maxQuantity: ''
  });

  const categoryOptions = [
    { value: 'fruits', label: 'Fruits' },
    { value: 'vegetables', label: 'Vegetables' },
    { value: 'dairy', label: 'Dairy' },
    { value: 'meat', label: 'Meat & Poultry' },
    { value: 'pantry', label: 'Pantry Items' },
    { value: 'beverages', label: 'Beverages' },
    { value: 'snacks', label: 'Snacks' },
    { value: 'frozen', label: 'Frozen Foods' }
  ];

  const storeOptions = [
    { value: 'walmart', label: 'Walmart' },
    { value: 'target', label: 'Target' },
    { value: 'kroger', label: 'Kroger' },
    { value: 'safeway', label: 'Safeway' },
    { value: 'wholefoods', label: 'Whole Foods' },
    { value: 'costco', label: 'Costco' }
  ];

  const paymentMethodOptions = [
    { value: 'cash', label: 'Cash' },
    { value: 'credit', label: 'Credit Card' },
    { value: 'debit', label: 'Debit Card' },
    { value: 'digital', label: 'Digital Wallet' }
  ];

  const handleApplyFilters = () => {
    if (onApplyFilters) {
      onApplyFilters(filters);
    }
    onToggle();
  };

  const handleResetFilters = () => {
    setFilters({
      categories: [],
      priceRange: { min: '', max: '' },
      stores: [],
      paymentMethods: [],
      itemNames: '',
      minQuantity: '',
      maxQuantity: ''
    });
  };

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        onClick={onToggle}
        iconName="Filter"
        iconPosition="left"
        className="mb-6"
      >
        Advanced Filters
      </Button>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Advanced Filters</h3>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          iconName="X"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Categories */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Categories</label>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {categoryOptions?.map((category) => (
              <Checkbox
                key={category?.value}
                label={category?.label}
                checked={filters?.categories?.includes(category?.value)}
                onChange={(e) => {
                  if (e?.target?.checked) {
                    setFilters(prev => ({
                      ...prev,
                      categories: [...prev?.categories, category?.value]
                    }));
                  } else {
                    setFilters(prev => ({
                      ...prev,
                      categories: prev?.categories?.filter(c => c !== category?.value)
                    }));
                  }
                }}
              />
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Price Range</label>
          <div className="space-y-3">
            <Input
              type="number"
              placeholder="Min price"
              value={filters?.priceRange?.min}
              onChange={(e) => setFilters(prev => ({
                ...prev,
                priceRange: { ...prev?.priceRange, min: e?.target?.value }
              }))}
            />
            <Input
              type="number"
              placeholder="Max price"
              value={filters?.priceRange?.max}
              onChange={(e) => setFilters(prev => ({
                ...prev,
                priceRange: { ...prev?.priceRange, max: e?.target?.value }
              }))}
            />
          </div>
        </div>

        {/* Stores */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Stores</label>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {storeOptions?.map((store) => (
              <Checkbox
                key={store?.value}
                label={store?.label}
                checked={filters?.stores?.includes(store?.value)}
                onChange={(e) => {
                  if (e?.target?.checked) {
                    setFilters(prev => ({
                      ...prev,
                      stores: [...prev?.stores, store?.value]
                    }));
                  } else {
                    setFilters(prev => ({
                      ...prev,
                      stores: prev?.stores?.filter(s => s !== store?.value)
                    }));
                  }
                }}
              />
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Payment Methods</label>
          <div className="space-y-2">
            {paymentMethodOptions?.map((method) => (
              <Checkbox
                key={method?.value}
                label={method?.label}
                checked={filters?.paymentMethods?.includes(method?.value)}
                onChange={(e) => {
                  if (e?.target?.checked) {
                    setFilters(prev => ({
                      ...prev,
                      paymentMethods: [...prev?.paymentMethods, method?.value]
                    }));
                  } else {
                    setFilters(prev => ({
                      ...prev,
                      paymentMethods: prev?.paymentMethods?.filter(p => p !== method?.value)
                    }));
                  }
                }}
              />
            ))}
          </div>
        </div>

        {/* Item Names */}
        <div>
          <Input
            label="Item Names"
            placeholder="Search by item name..."
            value={filters?.itemNames}
            onChange={(e) => setFilters(prev => ({ ...prev, itemNames: e?.target?.value }))}
          />
        </div>

        {/* Quantity Range */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Quantity Range</label>
          <div className="space-y-3">
            <Input
              type="number"
              placeholder="Min quantity"
              value={filters?.minQuantity}
              onChange={(e) => setFilters(prev => ({ ...prev, minQuantity: e?.target?.value }))}
            />
            <Input
              type="number"
              placeholder="Max quantity"
              value={filters?.maxQuantity}
              onChange={(e) => setFilters(prev => ({ ...prev, maxQuantity: e?.target?.value }))}
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-6 border-t border-border">
        <Button
          variant="default"
          onClick={handleApplyFilters}
          iconName="Check"
          iconPosition="left"
          className="flex-1 sm:flex-none"
        >
          Apply Filters
        </Button>
        <Button
          variant="outline"
          onClick={handleResetFilters}
          iconName="RotateCcw"
          iconPosition="left"
          className="flex-1 sm:flex-none"
        >
          Reset
        </Button>
      </div>
    </div>
  );
};

export default AdvancedFilters;