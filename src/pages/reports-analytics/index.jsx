import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import FloatingActionButton from '../../components/ui/FloatingActionButton';
import TimeRangeSelector from './components/TimeRangeSelector';
import SpendingTrendsChart from './components/SpendingTrendsChart';
import CategoryBreakdownChart from './components/CategoryBreakdownChart';
import TopItemsList from './components/TopItemsList';
import MonthlyComparisonWidget from './components/MonthlyComparisonWidget';
import ExportSection from './components/ExportSection';
import AdvancedFilters from './components/AdvancedFilters';



const ReportsAnalytics = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('month');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  // Mock data for spending trends
  const spendingTrendsData = {
    week: [
      { date: '2025-08-25', amount: 45.67 },
      { date: '2025-08-26', amount: 32.45 },
      { date: '2025-08-27', amount: 78.90 },
      { date: '2025-08-28', amount: 56.23 },
      { date: '2025-08-29', amount: 89.12 },
      { date: '2025-08-30', amount: 67.34 },
      { date: '2025-08-31', amount: 123.45 }
    ],
    month: [
      { date: '2025-08-01', amount: 234.56 },
      { date: '2025-08-05', amount: 189.23 },
      { date: '2025-08-10', amount: 345.67 },
      { date: '2025-08-15', amount: 278.90 },
      { date: '2025-08-20', amount: 456.78 },
      { date: '2025-08-25', amount: 321.45 },
      { date: '2025-08-31', amount: 398.76 }
    ],
    quarter: [
      { date: '2025-06-01', amount: 1234.56 },
      { date: '2025-07-01', amount: 1456.78 },
      { date: '2025-08-01', amount: 1678.90 }
    ],
    year: [
      { date: '2025-01-01', amount: 4567.89 },
      { date: '2025-02-01', amount: 3456.78 },
      { date: '2025-03-01', amount: 5678.90 },
      { date: '2025-04-01', amount: 4321.23 },
      { date: '2025-05-01', amount: 5432.10 },
      { date: '2025-06-01', amount: 4876.54 },
      { date: '2025-07-01', amount: 5123.45 },
      { date: '2025-08-01', amount: 5789.12 }
    ]
  };

  // Mock data for category breakdown
  const categoryBreakdownData = [
    { name: "Fruits", amount: 234.56, items: 45 },
    { name: "Vegetables", amount: 189.23, items: 38 },
    { name: "Dairy", amount: 156.78, items: 22 },
    { name: "Meat & Poultry", amount: 345.67, items: 18 },
    { name: "Pantry Items", amount: 278.90, items: 52 },
    { name: "Beverages", amount: 123.45, items: 28 },
    { name: "Snacks", amount: 98.76, items: 15 },
    { name: "Frozen Foods", amount: 167.89, items: 24 }
  ];

  // Mock data for top items
  const topItemsData = [
    { name: "Bananas", category: "Fruits", totalSpent: 45.67, quantity: 12 },
    { name: "Milk", category: "Dairy", totalSpent: 38.94, quantity: 8 },
    { name: "Chicken Breast", category: "Meat & Poultry", totalSpent: 89.76, quantity: 6 },
    { name: "Bread", category: "Pantry Items", totalSpent: 23.45, quantity: 9 },
    { name: "Apples", category: "Fruits", totalSpent: 34.56, quantity: 7 },
    { name: "Eggs", category: "Dairy", totalSpent: 28.90, quantity: 5 },
    { name: "Rice", category: "Pantry Items", totalSpent: 45.23, quantity: 4 },
    { name: "Yogurt", category: "Dairy", totalSpent: 32.10, quantity: 8 }
  ];

  // Mock data for monthly comparison
  const monthlyComparisonData = {
    currentMonth: {
      month: "August 2025",
      amount: 1234.56,
      trips: 15
    },
    previousMonth: {
      month: "July 2025",
      amount: 1089.23,
      trips: 13
    }
  };

  useEffect(() => {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('preferredLanguage') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const handleTimeRangeChange = (range) => {
    setSelectedTimeRange(range);
  };

  const handleExport = (config) => {
    console.log('Exporting with config:', config);
    // Export functionality would be implemented here
  };

  const handleApplyFilters = (filters) => {
    console.log('Applying filters:', filters);
    // Filter functionality would be implemented here
  };

  const contextualActions = [
    {
      label: 'Export',
      icon: 'Download',
      variant: 'outline',
      onClick: () => document.getElementById('export-section')?.scrollIntoView({ behavior: 'smooth' })
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header contextualActions={contextualActions} />
      <main className="pt-16">
        <div className="container mx-auto px-4 py-6 max-w-7xl">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Reports & Analytics</h1>
              <p className="text-muted-foreground">
                Understand your grocery spending patterns and optimize your budget
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <TimeRangeSelector 
                selectedRange={selectedTimeRange}
                onRangeChange={handleTimeRangeChange}
              />
            </div>
          </div>

          {/* Advanced Filters */}
          <div className="lg:hidden">
            <AdvancedFilters
              isOpen={showAdvancedFilters}
              onToggle={() => setShowAdvancedFilters(!showAdvancedFilters)}
              onApplyFilters={handleApplyFilters}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Desktop Sidebar - Advanced Filters */}
            <div className="hidden lg:block lg:col-span-1">
              <div className="sticky top-24">
                <AdvancedFilters
                  isOpen={true}
                  onToggle={() => {}}
                  onApplyFilters={handleApplyFilters}
                />
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Spending Trends Chart */}
              <SpendingTrendsChart 
                data={spendingTrendsData?.[selectedTimeRange]}
                timeRange={selectedTimeRange}
              />

              {/* Mobile: Stacked Layout */}
              <div className="lg:hidden space-y-6">
                <CategoryBreakdownChart data={categoryBreakdownData} />
                <TopItemsList data={topItemsData} />
                <MonthlyComparisonWidget 
                  currentMonth={monthlyComparisonData?.currentMonth}
                  previousMonth={monthlyComparisonData?.previousMonth}
                />
              </div>

              {/* Desktop: Grid Layout */}
              <div className="hidden lg:grid lg:grid-cols-2 gap-6">
                <CategoryBreakdownChart data={categoryBreakdownData} />
                <TopItemsList data={topItemsData} />
              </div>

              <div className="hidden lg:block">
                <MonthlyComparisonWidget 
                  currentMonth={monthlyComparisonData?.currentMonth}
                  previousMonth={monthlyComparisonData?.previousMonth}
                />
              </div>

              {/* Export Section */}
              <div id="export-section">
                <ExportSection onExport={handleExport} />
              </div>

              {/* Quick Stats Summary */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Stats</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      ${spendingTrendsData?.[selectedTimeRange]?.reduce((sum, item) => sum + item?.amount, 0)?.toFixed(2)}
                    </div>
                    <div className="text-sm text-muted-foreground">Total Spent</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success">
                      {categoryBreakdownData?.length}
                    </div>
                    <div className="text-sm text-muted-foreground">Categories</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-warning">
                      {topItemsData?.reduce((sum, item) => sum + item?.quantity, 0)}
                    </div>
                    <div className="text-sm text-muted-foreground">Items Bought</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent">
                      {spendingTrendsData?.[selectedTimeRange]?.length}
                    </div>
                    <div className="text-sm text-muted-foreground">Shopping Trips</div>
                  </div>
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

export default ReportsAnalytics;