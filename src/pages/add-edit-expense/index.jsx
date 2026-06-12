import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ExpenseForm from './components/ExpenseForm';

const AddEditExpense = () => {
  const location = useLocation();
  const editingExpense = location?.state?.expense;
  const isEditing = !!editingExpense;

  const contextualActions = [
    {
      label: 'View All',
      icon: 'List',
      variant: 'ghost',
      onClick: () => window.location.href = '/expense-list'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header contextualActions={contextualActions} />
      
      <main className="pt-16">
        <div className="max-w-4xl mx-auto px-4 py-6 lg:px-6 lg:py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
                <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                  <span className="text-xs font-bold text-primary-foreground">
                    {isEditing ? 'E' : '+'}
                  </span>
                </div>
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
                  {isEditing ? 'Edit Expense' : 'Add New Expense'}
                </h1>
                <p className="text-muted-foreground">
                  {isEditing 
                    ? 'Update the details of your grocery purchase' :'Record a new grocery purchase with detailed information'
                  }
                </p>
              </div>
            </div>
          </div>

          {/* Form Container */}
          <div className="bg-card border border-border rounded-xl shadow-sm">
            <div className="p-6 lg:p-8">
              <ExpenseForm />
            </div>
          </div>

          {/* Help Text */}
          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-start space-x-3">
              <div className="flex items-center justify-center w-5 h-5 bg-primary/20 rounded-full mt-0.5">
                <span className="text-xs text-primary">💡</span>
              </div>
              <div className="text-sm text-muted-foreground">
                <p className="font-medium mb-1">Tips for accurate tracking:</p>
                <ul className="space-y-1 text-xs">
                  <li>• Use specific item names for better categorization</li>
                  <li>• Include unit prices for bulk purchases</li>
                  <li>• Add notes for special deals or discounts</li>
                  <li>• Select the most appropriate category for analysis</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddEditExpense;