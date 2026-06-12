import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const StoreSelector = ({ selectedStore, onStoreChange, error }) => {
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newStoreName, setNewStoreName] = useState('');

  const commonStores = [
    { value: 'walmart', label: 'Walmart' },
    { value: 'target', label: 'Target' },
    { value: 'kroger', label: 'Kroger' },
    { value: 'safeway', label: 'Safeway' },
    { value: 'whole-foods', label: 'Whole Foods Market' },
    { value: 'costco', label: 'Costco' },
    { value: 'trader-joes', label: "Trader Joe\'s" },
    { value: 'publix', label: 'Publix' },
    { value: 'aldi', label: 'ALDI' },
    { value: 'food-lion', label: 'Food Lion' }
  ];

  const handleAddNewStore = () => {
    if (newStoreName?.trim()) {
      const newStoreValue = newStoreName?.toLowerCase()?.replace(/\s+/g, '-');
      onStoreChange(newStoreValue);
      setNewStoreName('');
      setIsAddingNew(false);
    }
  };

  const handleCancelAdd = () => {
    setNewStoreName('');
    setIsAddingNew(false);
  };

  if (isAddingNew) {
    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-foreground">
          Add New Store
        </label>
        <div className="space-y-3">
          <Input
            type="text"
            value={newStoreName}
            onChange={(e) => setNewStoreName(e?.target?.value)}
            placeholder="Enter store name"
            error={error}
          />
          
          <div className="flex space-x-2">
            <Button
              variant="default"
              size="sm"
              onClick={handleAddNewStore}
              disabled={!newStoreName?.trim()}
              iconName="Check"
              className="flex-1"
            >
              Add Store
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCancelAdd}
              iconName="X"
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-foreground">
          Store Location
        </label>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsAddingNew(true)}
          iconName="Plus"
          className="text-xs"
        >
          Add New
        </Button>
      </div>
      
      <Select
        options={commonStores}
        value={selectedStore}
        onChange={onStoreChange}
        placeholder="Select store"
        searchable
        clearable
        error={error}
      />
    </div>
  );
};

export default StoreSelector;