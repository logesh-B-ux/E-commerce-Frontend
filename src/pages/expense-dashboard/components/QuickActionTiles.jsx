import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const QuickActionTiles = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 'reports',
      title: 'Reports',
      description: 'View analytics',
      icon: 'BarChart3',
      color: '#3B82F6',
      path: '/reports-analytics'
    },
    {
      id: 'categories',
      title: 'Categories',
      description: 'Manage types',
      icon: 'Tags',
      color: '#10B981',
      path: '/categories-management'
    },
    {
      id: 'export',
      title: 'Export',
      description: 'Download CSV',
      icon: 'Download',
      color: '#8B5CF6',
      action: 'export'
    },
    {
      id: 'add',
      title: 'Add Expense',
      description: 'Quick entry',
      icon: 'Plus',
      color: '#F59E0B',
      path: '/add-edit-expense'
    }
  ];

  const handleActionClick = (action) => {
    if (action?.path) {
      navigate(action?.path);
    } else if (action?.action === 'export') {
      // Mock export functionality
      const csvData = `Item Name,Category,Quantity,Price,Date\nApples,Fruits,2,$4.50,2025-08-30\nMilk,Dairy,1,$3.99,2025-08-29`;
      const blob = new Blob([csvData], { type: 'text/csv' });
      const url = window.URL?.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'grocery-expenses.csv';
      document.body?.appendChild(a);
      a?.click();
      document.body?.removeChild(a);
      window.URL?.revokeObjectURL(url);
    }
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {quickActions?.map((action) => (
        <div
          key={action?.id}
          className="bg-card rounded-lg p-4 shadow-sm border border-border cursor-pointer hover:shadow-md transition-all duration-150 ease-out hover:scale-105"
          onClick={() => handleActionClick(action)}
        >
          <div className="flex flex-col items-center text-center space-y-3">
            <div 
              className="flex items-center justify-center w-12 h-12 rounded-lg"
              style={{ backgroundColor: `${action?.color}20` }}
            >
              <Icon name={action?.icon} size={24} color={action?.color} />
            </div>
            <div>
              <h3 className="font-medium text-sm text-foreground">{action?.title}</h3>
              <p className="text-xs text-muted-foreground mt-1">{action?.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickActionTiles;