import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import FloatingActionButton from '../../components/ui/FloatingActionButton';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import ExpenseCard from './components/ExpenseCard';
import ExpenseTable from './components/ExpenseTable';
import FilterChips from './components/FilterChips';
import FilterSidebar from './components/FilterSidebar';
import BulkActionBar from './components/BulkActionBar';
import SortModal from './components/SortModal';
import SearchBar from './components/SearchBar';

const ExpenseList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Load expenses from localStorage instead of using mock data
  const loadExpensesFromStorage = () => {
    const storedExpenses = localStorage.getItem('groceryExpenses');
    return storedExpenses ? JSON.parse(storedExpenses) : [];
  };

  // State management
  const [expenses, setExpenses] = useState(loadExpensesFromStorage());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);
  const [isSortModalOpen, setIsSortModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'table'
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [filters, setFilters] = useState({
    categories: [],
    stores: [],
    dateRange: { start: '', end: '' },
    priceRange: { min: 0, max: 1000 }
  });

  // Load expenses from localStorage on component mount and when returning from add/edit
  useEffect(() => {
    const loadedExpenses = loadExpensesFromStorage();
    setExpenses(loadedExpenses);
    
    // Show success message if returning from add/edit page
    if (location?.state?.message) {
      // You can add a toast notification here if you have a toast system
      console.log(location?.state?.message);
    }
  }, [location?.state]);

  // Responsive view mode
  useEffect(() => {
    const handleResize = () => {
      setViewMode(window.innerWidth >= 1024 ? 'table' : 'cards');
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Filter and search logic
  const filteredExpenses = useMemo(() => {
    let filtered = expenses;

    // Search filter
    if (searchQuery) {
      filtered = filtered?.filter(expense =>
        expense?.itemName?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        expense?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        expense?.store?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Category filter
    if (filters?.categories?.length > 0) {
      filtered = filtered?.filter(expense =>
        filters?.categories?.includes(expense?.category)
      );
    }

    // Store filter
    if (filters?.stores && filters?.stores?.length > 0) {
      filtered = filtered?.filter(expense =>
        filters?.stores?.includes(expense?.store)
      );
    }

    // Date range filter
    if (filters?.dateRange?.start || filters?.dateRange?.end) {
      filtered = filtered?.filter(expense => {
        const expenseDate = new Date(expense.date);
        const startDate = filters?.dateRange?.start ? new Date(filters.dateRange.start) : null;
        const endDate = filters?.dateRange?.end ? new Date(filters.dateRange.end) : null;

        if (startDate && expenseDate < startDate) return false;
        if (endDate && expenseDate > endDate) return false;
        return true;
      });
    }

    // Price range filter
    if (filters?.priceRange?.min > 0 || filters?.priceRange?.max < 1000) {
      filtered = filtered?.filter(expense =>
        expense?.price >= filters?.priceRange?.min && expense?.price <= filters?.priceRange?.max
      );
    }

    return filtered;
  }, [expenses, searchQuery, filters]);

  // Sort logic
  const sortedExpenses = useMemo(() => {
    const sorted = [...filteredExpenses];
    
    sorted?.sort((a, b) => {
      let aValue = a?.[sortConfig?.key];
      let bValue = b?.[sortConfig?.key];

      // Handle different data types
      if (sortConfig?.key === 'date') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      } else if (sortConfig?.key === 'price') {
        aValue = parseFloat(aValue);
        bValue = parseFloat(bValue);
      } else if (typeof aValue === 'string') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      if (aValue < bValue) {
        return sortConfig?.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig?.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    return sorted;
  }, [filteredExpenses, sortConfig]);

  // Category statistics for filter sidebar
  const categoryStats = useMemo(() => {
    const stats = {};
    expenses?.forEach(expense => {
      if (!stats?.[expense?.category]) {
        stats[expense.category] = { count: 0, total: 0 };
      }
      stats[expense.category].count++;
      stats[expense.category].total += expense?.price;
    });
    return stats;
  }, [expenses]);

  // New reset functionality
  const handleResetTotalSpent = () => {
    if (window.confirm('Are you sure you want to reset all expenses? This action cannot be undone.')) {
      setExpenses([]);
      localStorage.removeItem('groceryExpenses');
      setSelectedItems([]);
      
      // Show success message
      alert('All expenses have been reset successfully!');
    }
  };

  // Event handlers
  const handleEdit = (expense) => {
    navigate('/add-edit-expense', { state: { expense } });
  };

  const handleDelete = (expenseId) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      const updatedExpenses = expenses?.filter(expense => expense?.id !== expenseId);
      setExpenses(updatedExpenses);
      localStorage.setItem('groceryExpenses', JSON.stringify(updatedExpenses));
      setSelectedItems(prev => prev?.filter(id => id !== expenseId));
    }
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedItems?.length} selected expenses?`)) {
      const updatedExpenses = expenses?.filter(expense => !selectedItems?.includes(expense?.id));
      setExpenses(updatedExpenses);
      localStorage.setItem('groceryExpenses', JSON.stringify(updatedExpenses));
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (expenseId) => {
    setSelectedItems(prev =>
      prev?.includes(expenseId)
        ? prev?.filter(id => id !== expenseId)
        : [...prev, expenseId]
    );
  };

  const handleSelectAll = () => {
    const allSelected = sortedExpenses?.every(expense => selectedItems?.includes(expense?.id));
    if (allSelected) {
      setSelectedItems([]);
    } else {
      setSelectedItems(sortedExpenses?.map(expense => expense?.id));
    }
  };

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleExport = () => {
    const selectedExpenses = expenses?.filter(expense => selectedItems?.includes(expense?.id));
    const csvContent = [
      ['Item Name', 'Category', 'Quantity', 'Price', 'Date', 'Store'],
      ...selectedExpenses?.map(expense => [
        expense?.itemName,
        expense?.category,
        expense?.quantity,
        expense?.price,
        expense?.date,
        expense?.store
      ])
    ]?.map(row => row?.join(','))?.join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'expenses.csv';
    a?.click();
    window.URL?.revokeObjectURL(url);
  };

  const handleRemoveFilter = (filterKey) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      if (filterKey === 'categories') {
        newFilters.categories = [];
      } else if (filterKey === 'stores') {
        newFilters.stores = [];
      } else if (filterKey === 'dateRange') {
        newFilters.dateRange = { start: '', end: '' };
      } else if (filterKey === 'priceRange') {
        newFilters.priceRange = { min: 0, max: 1000 };
      }
      return newFilters;
    });
  };

  const handleClearAllFilters = () => {
    setFilters({
      categories: [],
      stores: [],
      dateRange: { start: '', end: '' },
      priceRange: { min: 0, max: 1000 }
    });
    setSearchQuery('');
  };

  const hasActiveFilters = useMemo(() => {
    return filters?.categories?.length > 0 ||
           (filters?.stores && filters?.stores?.length > 0) ||
           filters?.dateRange?.start ||
           filters?.dateRange?.end ||
           filters?.priceRange?.min > 0 ||
           filters?.priceRange?.max < 1000 ||
           searchQuery;
  }, [filters, searchQuery]);

  const contextualActions = [
    {
      label: 'Sort',
      icon: 'ArrowUpDown',
      variant: 'outline',
      onClick: () => setIsSortModalOpen(true)
    },
    {
      label: 'Reset All',
      icon: 'RotateCcw',
      variant: 'destructive',
      onClick: handleResetTotalSpent
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header contextualActions={contextualActions} />
      <div className="pt-16 flex">
        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block">
          <FilterSidebar
            isOpen={true}
            onClose={() => {}}
            filters={filters}
            onFiltersChange={setFilters}
            categoryStats={categoryStats}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1 lg:max-w-none">
          {/* Search Bar */}
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onFilterToggle={() => setIsFilterSidebarOpen(true)}
            hasActiveFilters={hasActiveFilters}
          />

          {/* Filter Chips */}
          <FilterChips
            activeFilters={filters}
            onRemoveFilter={handleRemoveFilter}
            onClearAll={handleClearAllFilters}
          />

          {/* Bulk Action Bar */}
          <BulkActionBar
            selectedCount={selectedItems?.length}
            onDelete={handleBulkDelete}
            onExport={handleExport}
            onClearSelection={() => setSelectedItems([])}
          />

          {/* Content Area */}
          <div className="p-4">
            {/* Summary Stats with Reset Button */}
            <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-lg font-semibold text-foreground">Expense Summary</h2>
              {expenses?.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleResetTotalSpent}
                  className="text-destructive hover:text-destructive-foreground hover:bg-destructive border-destructive"
                >
                  <Icon name="RotateCcw" size={16} className="mr-2" />
                  Reset Total Spent
                </Button>
              )}
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-foreground">
                  {sortedExpenses?.length}
                </div>
                <div className="text-sm text-muted-foreground">Total Items</div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-foreground">
                  ${sortedExpenses?.reduce((sum, expense) => sum + expense?.price, 0)?.toFixed(2)}
                </div>
                <div className="text-sm text-muted-foreground">Total Spent</div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-foreground">
                  ${sortedExpenses?.length > 0 ? (sortedExpenses?.reduce((sum, expense) => sum + expense?.price, 0) / sortedExpenses?.length)?.toFixed(2) : '0.00'}
                </div>
                <div className="text-sm text-muted-foreground">Avg. Price</div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-foreground">
                  {new Set(sortedExpenses?.map(e => e?.category))?.size}
                </div>
                <div className="text-sm text-muted-foreground">Categories</div>
              </div>
            </div>

            {/* Expense List */}
            {viewMode === 'cards' ? (
              <div className="space-y-3">
                {sortedExpenses?.map((expense) => (
                  <ExpenseCard
                    key={expense?.id}
                    expense={expense}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    isSelected={selectedItems?.includes(expense?.id)}
                    onSelect={handleSelectItem}
                  />
                ))}
                
                {sortedExpenses?.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🛒</div>
                    <h3 className="text-lg font-medium text-foreground mb-2">No expenses found</h3>
                    <p className="text-muted-foreground mb-4">
                      {hasActiveFilters 
                        ? 'Try adjusting your filters or search terms.' :'Start by adding your first grocery expense.'
                      }
                    </p>
                    <Button
                      variant="default"
                      onClick={() => navigate('/add-edit-expense')}
                    >
                      Add Expense
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <ExpenseTable
                expenses={sortedExpenses}
                onEdit={handleEdit}
                onDelete={handleDelete}
                selectedItems={selectedItems}
                onSelectItem={handleSelectItem}
                onSelectAll={handleSelectAll}
                sortConfig={sortConfig}
                onSort={handleSort}
              />
            )}
          </div>
        </div>
      </div>
      {/* Mobile Filter Sidebar */}
      <FilterSidebar
        isOpen={isFilterSidebarOpen}
        onClose={() => setIsFilterSidebarOpen(false)}
        filters={filters}
        onFiltersChange={setFilters}
        categoryStats={categoryStats}
      />
      {/* Sort Modal */}
      <SortModal
        isOpen={isSortModalOpen}
        onClose={() => setIsSortModalOpen(false)}
        sortConfig={sortConfig}
        onSort={handleSort}
      />
      <FloatingActionButton />
    </div>
  );
};

export default ExpenseList;