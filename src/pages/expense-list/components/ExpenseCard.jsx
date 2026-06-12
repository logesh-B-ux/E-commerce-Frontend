import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { formatIndianPrice } from '../../../utils';

const ExpenseCard = ({ expense, onEdit, onDelete, isSelected, onSelect }) => {
  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatPrice = (price) => {
    return formatIndianPrice(price);
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Fruits': 'bg-green-100 text-green-800',
      'Vegetables': 'bg-emerald-100 text-emerald-800',
      'Dairy': 'bg-blue-100 text-blue-800',
      'Meat': 'bg-red-100 text-red-800',
      'Bakery': 'bg-orange-100 text-orange-800',
      'Beverages': 'bg-purple-100 text-purple-800',
      'Snacks': 'bg-yellow-100 text-yellow-800',
      'Frozen': 'bg-cyan-100 text-cyan-800',
      'Pantry': 'bg-gray-100 text-gray-800',
      'Other': 'bg-slate-100 text-slate-800'
    };
    return colors?.[category] || colors?.['Other'];
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 transition-all duration-150 ${
      isSelected ? 'ring-2 ring-primary border-primary' : 'hover:shadow-sm'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-3 flex-1">
          {onSelect && (
            <button
              onClick={() => onSelect(expense?.id)}
              className="mt-1 flex-shrink-0"
            >
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                isSelected 
                  ? 'bg-primary border-primary' :'border-border hover:border-primary'
              }`}>
                {isSelected && <Icon name="Check" size={12} color="white" />}
              </div>
            </button>
          )}
          
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-foreground truncate">{expense?.itemName}</h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(expense?.category)}`}>
                {expense?.category}
              </span>
              <span className="text-sm text-muted-foreground">
                Qty: {expense?.quantity}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 flex-shrink-0">
          <span className="text-lg font-semibold text-foreground">
            {formatPrice(expense?.price)}
          </span>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(expense)}
              iconName="Edit2"
              className="h-8 w-8"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(expense?.id)}
              iconName="Trash2"
              className="h-8 w-8 text-error hover:text-error"
            />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{formatDate(expense?.date)}</span>
        {expense?.store && (
          <span className="flex items-center space-x-1">
            <Icon name="MapPin" size={14} />
            <span>{expense?.store}</span>
          </span>
        )}
      </div>
    </div>
  );
};

export default ExpenseCard;