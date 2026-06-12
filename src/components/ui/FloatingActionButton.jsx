import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from './Button';

const FloatingActionButton = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Show FAB only on Dashboard and Expense List screens
  const showOnPaths = ['/expense-dashboard', '/expense-list'];
  const shouldShow = showOnPaths?.includes(location?.pathname);

  const handleAddExpense = () => {
    navigate('/add-edit-expense');
  };

  if (!shouldShow) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <Button
        variant="default"
        size="lg"
        onClick={handleAddExpense}
        iconName="Plus"
        className="rounded-full w-14 h-14 shadow-modal hover:shadow-lg transition-shadow duration-150 ease-out"
        aria-label="Add new expense"
      />
    </div>
  );
};

export default FloatingActionButton;