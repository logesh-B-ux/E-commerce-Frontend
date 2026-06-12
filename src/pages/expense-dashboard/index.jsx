import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import FloatingActionButton from '../../components/ui/FloatingActionButton';
import SpendingSummaryCard from './components/SpendingSummaryCard';
import CategorySpendingCard from './components/CategorySpendingCard';
import RecentExpensesList from './components/RecentExpensesList';
import QuickActionTiles from './components/QuickActionTiles';

const ExpenseDashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [currentMonthSpending, setCurrentMonthSpending] = useState(0);
  const [previousMonthSpending, setPreviousMonthSpending] = useState(0);

  // Mock data for expenses
  const mockExpenses = [
    {
      id: 1,
      itemName: "Organic Apples",
      category: "Fruits",
      quantity: 2,
      price: 4.50,
      date: "2025-08-30"
    },
    {
      id: 2,
      itemName: "Whole Milk",
      category: "Dairy",
      quantity: 1,
      price: 3.99,
      date: "2025-08-29"
    },
    {
      id: 3,
      itemName: "Fresh Spinach",
      category: "Vegetables",
      quantity: 1,
      price: 2.75,
      date: "2025-08-28"
    },
    {
      id: 4,
      itemName: "Chicken Breast",
      category: "Meat",
      quantity: 2,
      price: 12.99,
      date: "2025-08-27"
    },
    {
      id: 5,
      itemName: "Sourdough Bread",
      category: "Bakery",
      quantity: 1,
      price: 4.25,
      date: "2025-08-26"
    }
  ];

  // Mock category spending data
  const categorySpending = [
    {
      category: "Fruits",
      amount: 45.80,
      budget: 60.00,
      icon: "Apple",
      color: "#F59E0B"
    },
    {
      category: "Vegetables",
      amount: 32.50,
      budget: 40.00,
      icon: "Carrot",
      color: "#10B981"
    },
    {
      category: "Dairy",
      amount: 28.75,
      budget: 35.00,
      icon: "Milk",
      color: "#3B82F6"
    },
    {
      category: "Meat",
      amount: 67.90,
      budget: 80.00,
      icon: "Beef",
      color: "#EF4444"
    },
    {
      category: "Bakery",
      amount: 22.40,
      budget: 25.00,
      icon: "Croissant",
      color: "#8B5CF6"
    },
    {
      category: "Beverages",
      amount: 18.60,
      budget: 30.00,
      icon: "Coffee",
      color: "#06B6D4"
    }
  ];

  useEffect(() => {
    // Load expenses from localStorage or use mock data
    const savedExpenses = localStorage.getItem('groceryExpenses');
    if (savedExpenses) {
      const parsedExpenses = JSON.parse(savedExpenses);
      setExpenses(parsedExpenses);
      calculateMonthlySpending(parsedExpenses);
    } else {
      setExpenses(mockExpenses);
      calculateMonthlySpending(mockExpenses);
    }
  }, []);

  const calculateMonthlySpending = (expenseData) => {
    const currentDate = new Date();
    const currentMonth = currentDate?.getMonth();
    const currentYear = currentDate?.getFullYear();
    const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const previousYear = currentMonth === 0 ? currentYear - 1 : currentYear;

    const currentMonthTotal = expenseData?.filter(expense => {
        const expenseDate = new Date(expense.date);
        return expenseDate?.getMonth() === currentMonth && expenseDate?.getFullYear() === currentYear;
      })?.reduce((total, expense) => total + expense?.price, 0);

    const previousMonthTotal = expenseData?.filter(expense => {
        const expenseDate = new Date(expense.date);
        return expenseDate?.getMonth() === previousMonth && expenseDate?.getFullYear() === previousYear;
      })?.reduce((total, expense) => total + expense?.price, 0);

    setCurrentMonthSpending(currentMonthTotal);
    setPreviousMonthSpending(previousMonthTotal || 245.80); // Mock previous month data
  };

  const getCurrentMonthName = () => {
    return new Intl.DateTimeFormat('en-US', { month: 'long' })?.format(new Date());
  };

  const recentExpenses = expenses?.slice(0, 5);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Track your grocery spending and manage your budget
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="space-y-6">
            {/* Spending Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <SpendingSummaryCard
                  currentMonth={currentMonthSpending}
                  previousMonth={previousMonthSpending}
                  monthName={getCurrentMonthName()}
                />
              </div>
              <div className="lg:col-span-1">
                <div className="bg-card rounded-xl p-6 shadow-sm border border-border h-full">
                  <h3 className="font-semibold text-foreground mb-4">Monthly Budget</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Total Budget</span>
                      <span className="font-semibold text-foreground">$400.00</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Remaining</span>
                      <span className="font-semibold text-success">
                        ${(400 - currentMonthSpending)?.toFixed(2)}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="h-2 bg-primary rounded-full transition-all duration-300"
                        style={{ width: `${Math.min((currentMonthSpending / 400) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Spending */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">Category Spending</h2>
                <span className="text-sm text-muted-foreground">This month</span>
              </div>
              <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
                {categorySpending?.map((category) => (
                  <CategorySpendingCard
                    key={category?.category}
                    category={category?.category}
                    amount={category?.amount}
                    budget={category?.budget}
                    icon={category?.icon}
                    color={category?.color}
                  />
                ))}
              </div>
            </div>

            {/* Recent Expenses and Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RecentExpensesList expenses={recentExpenses} />
              
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
                  <QuickActionTiles />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <FloatingActionButton />
    </div>
  );
};

export default ExpenseDashboard;