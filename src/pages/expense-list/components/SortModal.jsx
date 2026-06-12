import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SortModal = ({ isOpen, onClose, sortConfig, onSort }) => {
  const sortOptions = [
    { key: 'date', label: 'Date', icon: 'Calendar' },
    { key: 'price', label: 'Price', icon: 'DollarSign' },
    { key: 'itemName', label: 'Item Name', icon: 'Type' },
    { key: 'category', label: 'Category', icon: 'Tag' },
    { key: 'quantity', label: 'Quantity', icon: 'Hash' }
  ];

  const handleSort = (key) => {
    onSort(key);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="fixed bottom-0 left-0 right-0 bg-card rounded-t-lg z-50 transform transition-transform duration-300 ease-out">
        <div className="p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Sort by</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              iconName="X"
            />
          </div>

          {/* Sort Options */}
          <div className="space-y-2">
            {sortOptions?.map((option) => {
              const isActive = sortConfig?.key === option?.key;
              const direction = isActive ? sortConfig?.direction : null;
              
              return (
                <button
                  key={option?.key}
                  onClick={() => handleSort(option?.key)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-primary/10 text-primary' :'hover:bg-muted text-foreground'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon name={option?.icon} size={20} />
                    <span className="font-medium">{option?.label}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {isActive && (
                      <span className="text-sm text-muted-foreground">
                        {direction === 'asc' ? 'A-Z' : 'Z-A'}
                      </span>
                    )}
                    <Icon 
                      name={isActive ? (direction === 'asc' ? 'ArrowUp' : 'ArrowDown') : 'ArrowUpDown'} 
                      size={16} 
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default SortModal;