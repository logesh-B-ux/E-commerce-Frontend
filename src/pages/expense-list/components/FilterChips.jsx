import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterChips = ({ activeFilters, onRemoveFilter, onClearAll }) => {
  const formatFilterValue = (key, value) => {
    switch (key) {
      case 'dateRange':
        if (value?.start && value?.end) {
          const start = new Date(value.start)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          const end = new Date(value.end)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          return `${start} - ${end}`;
        }
        return 'Date Range';
      case 'categories':
        return value?.length === 1 ? value?.[0] : `${value?.length} categories`;
      case 'priceRange':
        return `$${value?.min} - $${value?.max}`;
      case 'store':
        return value;
      default:
        return value;
    }
  };

  const getFilterLabel = (key) => {
    const labels = {
      dateRange: 'Date',
      categories: 'Category',
      priceRange: 'Price',
      store: 'Store'
    };
    return labels?.[key] || key;
  };

  const hasActiveFilters = Object.keys(activeFilters)?.some(key => {
    const value = activeFilters?.[key];
    if (Array.isArray(value)) return value?.length > 0;
    if (typeof value === 'object' && value !== null) {
      return Object.values(value)?.some(v => v !== null && v !== undefined && v !== '');
    }
    return value !== null && value !== undefined && value !== '';
  });

  if (!hasActiveFilters) return null;

  return (
    <div className="flex items-center space-x-2 px-4 py-3 bg-muted/50 border-b border-border overflow-x-auto">
      <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
        Filters:
      </span>
      <div className="flex items-center space-x-2 flex-1">
        {Object.entries(activeFilters)?.map(([key, value]) => {
          // Skip empty filters
          if (Array.isArray(value) && value?.length === 0) return null;
          if (typeof value === 'object' && value !== null) {
            const hasValue = Object.values(value)?.some(v => v !== null && v !== undefined && v !== '');
            if (!hasValue) return null;
          }
          if (!value) return null;

          return (
            <div
              key={key}
              className="inline-flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-full text-sm whitespace-nowrap"
            >
              <span className="font-medium">{getFilterLabel(key)}:</span>
              <span>{formatFilterValue(key, value)}</span>
              <button
                onClick={() => onRemoveFilter(key)}
                className="ml-1 hover:bg-primary/20 rounded-full p-0.5 transition-colors"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          );
        })}
      </div>
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          iconName="X"
          className="text-muted-foreground hover:text-foreground whitespace-nowrap"
        >
          Clear All
        </Button>
      )}
    </div>
  );
};

export default FilterChips;