import React from 'react';
import Icon from '../../../components/AppIcon';

const MonthlyComparisonWidget = ({ currentMonth, previousMonth }) => {
  const difference = currentMonth?.amount - previousMonth?.amount;
  const percentageChange = previousMonth?.amount > 0 ? ((difference / previousMonth?.amount) * 100) : 0;
  const isIncrease = difference > 0;

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Monthly Comparison</h3>
        <Icon name="TrendingUp" size={20} className="text-muted-foreground" />
      </div>
      <div className="space-y-6">
        {/* Current Month */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-muted-foreground">{currentMonth?.month}</div>
            <div className="text-2xl font-bold text-foreground">${currentMonth?.amount?.toFixed(2)}</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted-foreground">{currentMonth?.trips} trips</div>
            <div className="text-sm text-muted-foreground">${(currentMonth?.amount / currentMonth?.trips)?.toFixed(2)} avg</div>
          </div>
        </div>

        {/* Previous Month */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-muted-foreground">{previousMonth?.month}</div>
            <div className="text-xl font-semibold text-muted-foreground">${previousMonth?.amount?.toFixed(2)}</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted-foreground">{previousMonth?.trips} trips</div>
            <div className="text-sm text-muted-foreground">${(previousMonth?.amount / previousMonth?.trips)?.toFixed(2)} avg</div>
          </div>
        </div>

        {/* Comparison */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon 
                name={isIncrease ? "TrendingUp" : "TrendingDown"} 
                size={16} 
                className={isIncrease ? "text-error" : "text-success"} 
              />
              <span className="text-sm font-medium text-foreground">
                {isIncrease ? 'Increase' : 'Decrease'}
              </span>
            </div>
            <div className="text-right">
              <div className={`text-lg font-bold ${isIncrease ? 'text-error' : 'text-success'}`}>
                ${Math.abs(difference)?.toFixed(2)}
              </div>
              <div className={`text-sm ${isIncrease ? 'text-error' : 'text-success'}`}>
                {Math.abs(percentageChange)?.toFixed(1)}%
              </div>
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="bg-muted rounded-lg p-4">
          <div className="text-sm text-muted-foreground">
            {isIncrease ? (
              `You spent $${Math.abs(difference)?.toFixed(2)} more this month. Consider reviewing your shopping list to optimize spending.`
            ) : (
              `Great job! You saved $${Math.abs(difference)?.toFixed(2)} this month compared to last month.`
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonthlyComparisonWidget;