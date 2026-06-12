import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import { formatIndianPrice } from '../../../utils';

const CategorySpendingCard = ({ category, amount, budget, icon, color }) => {
  const navigate = useNavigate();
  const percentage = budget > 0 ? (amount / budget) * 100 : 0;
  const isOverBudget = percentage > 100;

  const handleCategoryClick = () => {
    navigate('/expense-list', { state: { filterCategory: category } });
  };

  return (
    <div 
      className="bg-card rounded-lg p-4 shadow-sm border border-border cursor-pointer hover:shadow-md transition-shadow duration-150 ease-out min-w-[160px] flex-shrink-0"
      onClick={handleCategoryClick}
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`flex items-center justify-center w-8 h-8 rounded-lg`} style={{ backgroundColor: `${color}20` }}>
          <Icon name={icon} size={16} color={color} />
        </div>
        <div className={`text-xs font-medium px-2 py-1 rounded-full ${
          isOverBudget 
            ? 'bg-error/10 text-error' :'bg-success/10 text-success'
        }`}>
          {percentage?.toFixed(0)}%
        </div>
      </div>
      <div className="space-y-2">
        <h3 className="font-medium text-sm text-foreground truncate">{category}</h3>
        <div className="text-lg font-semibold text-foreground">{formatIndianPrice(amount)}</div>
        
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Budget</span>
            <span>{formatIndianPrice(budget)}</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                isOverBudget ? 'bg-error' : 'bg-success'
              }`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategorySpendingCard;