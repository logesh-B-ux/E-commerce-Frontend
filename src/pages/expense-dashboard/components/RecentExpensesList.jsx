import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { formatIndianPrice } from '../../../utils';

const RecentExpensesList = ({ expenses }) => {
  const navigate = useNavigate();

  const getCategoryIcon = (category) => {
    const iconMap = {
      'Fruits': 'Apple',
      'Vegetables': 'Carrot',
      'Dairy': 'Milk',
      'Meat': 'Beef',
      'Bakery': 'Croissant',
      'Beverages': 'Coffee',
      'Snacks': 'Cookie',
      'Frozen': 'Snowflake'
    };
    return iconMap?.[category] || 'ShoppingCart';
  };

  const getCategoryColor = (category) => {
    const colorMap = {
      'Fruits': '#F59E0B',
      'Vegetables': '#10B981',
      'Dairy': '#3B82F6',
      'Meat': '#EF4444',
      'Bakery': '#8B5CF6',
      'Beverages': '#06B6D4',
      'Snacks': '#F97316',
      'Frozen': '#6366F1'
    };
    return colorMap?.[category] || '#64748B';
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric'
    })?.format(new Date(date));
  };

  const handleViewAll = () => {
    navigate('/expense-list');
  };

  return (
    <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Recent Expenses</h2>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={handleViewAll}
          iconName="ArrowRight"
          iconPosition="right"
        >
          View All
        </Button>
      </div>
      <div className="space-y-3">
        {expenses?.length === 0 ? (
          <div className="text-center py-8">
            <div className="flex items-center justify-center w-12 h-12 bg-muted rounded-full mx-auto mb-3">
              <Icon name="Receipt" size={24} color="var(--color-muted-foreground)" />
            </div>
            <p className="text-muted-foreground text-sm">No expenses recorded yet</p>
            <Button 
              variant="outline" 
              size="sm" 
              className="mt-3"
              onClick={() => navigate('/add-edit-expense')}
              iconName="Plus"
            >
              Add First Expense
            </Button>
          </div>
        ) : (
          expenses?.map((expense) => (
            <div key={expense?.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors duration-150 ease-out">
              <div 
                className="flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0"
                style={{ backgroundColor: `${getCategoryColor(expense?.category)}20` }}
              >
                <Icon 
                  name={getCategoryIcon(expense?.category)} 
                  size={18} 
                  color={getCategoryColor(expense?.category)} 
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-sm text-foreground truncate">
                    {expense?.itemName}
                  </h3>
                  <span className="font-semibold text-sm text-foreground ml-2">
                    {formatIndianPrice(expense?.price)}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-muted-foreground">
                    {expense?.category} • Qty: {expense?.quantity}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {formatDate(expense?.date)}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentExpensesList;