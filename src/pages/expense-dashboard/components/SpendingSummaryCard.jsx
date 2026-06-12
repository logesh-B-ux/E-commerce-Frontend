import React from 'react';
import Icon from '../../../components/AppIcon';
import { formatIndianPrice } from '../../../utils';

const SpendingSummaryCard = ({ currentMonth, previousMonth, monthName }) => {
  const difference = currentMonth - previousMonth;
  const percentageChange = previousMonth > 0 ? ((difference / previousMonth) * 100) : 0;
  const isIncrease = difference > 0;

  return (
    <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">This Month</h2>
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <Icon name="DollarSign" size={20} color="var(--color-primary)" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="text-3xl font-bold text-foreground">
          {formatIndianPrice(currentMonth)}
        </div>
        
        <div className="flex items-center space-x-2">
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
            isIncrease 
              ? 'bg-error/10 text-error' :'bg-success/10 text-success'
          }`}>
            <Icon 
              name={isIncrease ? 'TrendingUp' : 'TrendingDown'} 
              size={12} 
            />
            <span>{Math.abs(percentageChange)?.toFixed(1)}%</span>
          </div>
          <span className="text-sm text-muted-foreground">
            vs last month ({formatIndianPrice(previousMonth)})
          </span>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="text-sm text-muted-foreground">
          {monthName} grocery spending
        </div>
      </div>
    </div>
  );
};

export default SpendingSummaryCard;