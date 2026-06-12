import React from 'react';
import Icon from '../../../components/AppIcon';

const CategoryAnalytics = ({ categories }) => {
  // Calculate analytics
  const totalCategories = categories?.length;
  const totalSpent = categories?.reduce((sum, cat) => sum + cat?.totalSpent, 0);
  const totalItems = categories?.reduce((sum, cat) => sum + cat?.itemCount, 0);
  
  // Find most and least used categories
  const sortedByItems = [...categories]?.sort((a, b) => b?.itemCount - a?.itemCount);
  const mostUsed = sortedByItems?.[0];
  const leastUsed = sortedByItems?.[sortedByItems?.length - 1];
  
  // Find highest and lowest spending categories
  const sortedBySpending = [...categories]?.sort((a, b) => b?.totalSpent - a?.totalSpent);
  const highestSpending = sortedBySpending?.[0];
  const lowestSpending = sortedBySpending?.[sortedBySpending?.length - 1];

  // Calculate average spending per category
  const avgSpendingPerCategory = totalCategories > 0 ? totalSpent / totalCategories : 0;

  const analyticsCards = [
    {
      title: 'Total Categories',
      value: totalCategories,
      icon: 'Tags',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      title: 'Total Items',
      value: totalItems,
      icon: 'Package',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      title: 'Total Spent',
      value: `$${totalSpent?.toFixed(2)}`,
      icon: 'DollarSign',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      title: 'Avg per Category',
      value: `$${avgSpendingPerCategory?.toFixed(2)}`,
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="BarChart3" size={20} className="text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Category Analytics</h2>
      </div>
      {/* Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {analyticsCards?.map((card, index) => (
          <div key={index} className="text-center">
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${card?.bgColor} mb-2`}>
              <Icon name={card?.icon} size={20} className={card?.color} />
            </div>
            <p className="text-2xl font-bold text-foreground">{card?.value}</p>
            <p className="text-sm text-muted-foreground">{card?.title}</p>
          </div>
        ))}
      </div>
      {/* Category Insights */}
      {categories?.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-medium text-foreground">Category Insights</h3>
          
          <div className="grid gap-4">
            {/* Most Used Category */}
            <div className="flex items-center justify-between p-3 bg-success/5 border border-success/20 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: mostUsed?.color }}
                  />
                  <span className="font-medium text-foreground">{mostUsed?.name}</span>
                </div>
                <span className="text-xs bg-success text-success-foreground px-2 py-1 rounded-full">
                  Most Used
                </span>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{mostUsed?.itemCount} items</p>
                <p className="text-xs text-muted-foreground">${mostUsed?.totalSpent?.toFixed(2)}</p>
              </div>
            </div>

            {/* Highest Spending Category */}
            <div className="flex items-center justify-between p-3 bg-warning/5 border border-warning/20 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: highestSpending?.color }}
                  />
                  <span className="font-medium text-foreground">{highestSpending?.name}</span>
                </div>
                <span className="text-xs bg-warning text-warning-foreground px-2 py-1 rounded-full">
                  Highest Spending
                </span>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">${highestSpending?.totalSpent?.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">{highestSpending?.itemCount} items</p>
              </div>
            </div>

            {/* Optimization Suggestions */}
            <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
              <div className="flex items-start space-x-2">
                <Icon name="Lightbulb" size={16} className="text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Optimization Tip</p>
                  <p className="text-xs text-muted-foreground">
                    {leastUsed?.itemCount === 0 
                      ? `Consider removing unused category "${leastUsed?.name}" to keep your list organized.`
                      : `Category "${leastUsed?.name}" has low usage. Consider merging with similar categories.`
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Empty State */}
      {categories?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="BarChart3" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No categories available for analysis</p>
        </div>
      )}
    </div>
  );
};

export default CategoryAnalytics;