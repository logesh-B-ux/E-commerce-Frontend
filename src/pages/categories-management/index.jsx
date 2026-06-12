import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import FloatingActionButton from '../../components/ui/FloatingActionButton';
import CategoryCard from './components/CategoryCard';
import CategoryModal from './components/CategoryModal';
import CategoryAnalytics from './components/CategoryAnalytics';
import BulkEditModal from './components/BulkEditModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const CategoriesManagement = () => {
  const [categories, setCategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBulkEditOpen, setIsBulkEditOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // Initialize with default categories
  useEffect(() => {
    const defaultCategories = [
      {
        id: '1',
        name: 'Fruits',
        color: '#10B981',
        icon: 'Apple',
        description: 'Fresh fruits and seasonal produce',
        itemCount: 15,
        totalSpent: 89.50,
        recentItems: ['Apples', 'Bananas', 'Oranges', 'Grapes'],
        isDefault: true
      },
      {
        id: '2',
        name: 'Vegetables',
        color: '#059669',
        icon: 'Carrot',
        description: 'Fresh vegetables and leafy greens',
        itemCount: 22,
        totalSpent: 67.25,
        recentItems: ['Carrots', 'Broccoli', 'Spinach'],
        isDefault: true
      },
      {
        id: '3',
        name: 'Dairy',
        color: '#3B82F6',
        icon: 'Milk',
        description: 'Milk, cheese, yogurt and dairy products',
        itemCount: 8,
        totalSpent: 45.80,
        recentItems: ['Milk', 'Cheese', 'Yogurt'],
        isDefault: true
      },
      {
        id: '4',
        name: 'Meat & Poultry',
        color: '#EF4444',
        icon: 'Beef',
        description: 'Fresh meat, poultry and seafood',
        itemCount: 12,
        totalSpent: 156.90,
        recentItems: ['Chicken Breast', 'Ground Beef', 'Salmon'],
        isDefault: true
      },
      {
        id: '5',
        name: 'Bakery',
        color: '#F59E0B',
        icon: 'Bread',
        description: 'Bread, pastries and baked goods',
        itemCount: 6,
        totalSpent: 28.40,
        recentItems: ['Whole Wheat Bread', 'Croissants'],
        isDefault: true
      },
      {
        id: '6',
        name: 'Beverages',
        color: '#8B5CF6',
        icon: 'Coffee',
        description: 'Drinks, juices and beverages',
        itemCount: 9,
        totalSpent: 34.75,
        recentItems: ['Orange Juice', 'Coffee', 'Sparkling Water'],
        isDefault: false
      },
      {
        id: '7',
        name: 'Snacks',
        color: '#EC4899',
        icon: 'Cookie',
        description: 'Chips, cookies and snack foods',
        itemCount: 4,
        totalSpent: 19.60,
        recentItems: ['Potato Chips', 'Cookies'],
        isDefault: false
      }
    ];

    setCategories(defaultCategories);
  }, []);

  // Filter and sort categories
  const filteredAndSortedCategories = categories?.filter(category => 
      category?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase())
    )?.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a?.name?.localeCompare(b?.name);
        case 'items':
          return b?.itemCount - a?.itemCount;
        case 'spending':
          return b?.totalSpent - a?.totalSpent;
        case 'recent':
          return new Date(b.lastUsed || 0) - new Date(a.lastUsed || 0);
        default:
          return 0;
      }
    });

  const handleAddCategory = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const handleSaveCategory = (categoryData) => {
    if (editingCategory) {
      // Update existing category
      setCategories(prev => prev?.map(cat => 
        cat?.id === editingCategory?.id 
          ? { ...cat, ...categoryData, lastModified: new Date()?.toISOString() }
          : cat
      ));
    } else {
      // Add new category
      const newCategory = {
        ...categoryData,
        itemCount: 0,
        totalSpent: 0,
        recentItems: [],
        isDefault: false,
        createdAt: new Date()?.toISOString()
      };
      setCategories(prev => [...prev, newCategory]);
    }
  };

  const handleDeleteCategory = (categoryId) => {
    if (window.confirm('Are you sure you want to delete this category? Items in this category will be moved to "Uncategorized".')) {
      setCategories(prev => prev?.filter(cat => cat?.id !== categoryId));
    }
  };

  const handleBulkAction = (actionData) => {
    const { action, categoryIds, mergeTarget } = actionData;

    if (action === 'delete') {
      if (window.confirm(`Are you sure you want to delete ${categoryIds?.length} categories? Items will be moved to "Uncategorized".`)) {
        setCategories(prev => prev?.filter(cat => !categoryIds?.includes(cat?.id)));
      }
    } else if (action === 'merge' && mergeTarget) {
      const targetCategory = categories?.find(cat => cat?.id === mergeTarget);
      const categoriesToMerge = categories?.filter(cat => categoryIds?.includes(cat?.id));
      
      if (targetCategory && window.confirm(`Merge ${categoryIds?.length} categories into "${targetCategory?.name}"?`)) {
        // Calculate merged totals
        const mergedItemCount = categoriesToMerge?.reduce((sum, cat) => sum + cat?.itemCount, 0);
        const mergedTotalSpent = categoriesToMerge?.reduce((sum, cat) => sum + cat?.totalSpent, 0);
        const mergedRecentItems = categoriesToMerge?.flatMap(cat => cat?.recentItems || []);

        setCategories(prev => prev?.map(cat => 
          cat?.id === mergeTarget 
            ? {
                ...cat,
                itemCount: cat?.itemCount + mergedItemCount,
                totalSpent: cat?.totalSpent + mergedTotalSpent,
                recentItems: [...new Set([...cat.recentItems, ...mergedRecentItems])]?.slice(0, 5)
              }
            : cat
        )?.filter(cat => !categoryIds?.includes(cat?.id)));
      }
    }
  };

  const contextualActions = [
    {
      label: 'Analytics',
      icon: 'BarChart3',
      variant: 'outline',
      onClick: () => setIsAnalyticsOpen(true)
    },
    {
      label: 'Bulk Edit',
      icon: 'Edit3',
      variant: 'outline',
      onClick: () => setIsBulkEditOpen(true)
    },
    {
      label: 'Add Category',
      icon: 'Plus',
      variant: 'default',
      onClick: handleAddCategory
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header contextualActions={contextualActions} />
      <main className="pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Categories Management</h1>
                <p className="text-muted-foreground">
                  Organize your expenses with {categories?.length} categories
                </p>
              </div>
              
              {/* Mobile Add Button */}
              <Button
                variant="default"
                onClick={handleAddCategory}
                iconName="Plus"
                className="sm:hidden"
              >
                Add
              </Button>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Icon 
                  name="Search" 
                  size={20} 
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
                />
                <input
                  type="text"
                  placeholder="Search categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e?.target?.value)}
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e?.target?.value)}
                className="px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="name">Sort by Name</option>
                <option value="items">Sort by Items</option>
                <option value="spending">Sort by Spending</option>
              </select>

              {/* View Mode */}
              <div className="flex border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-2 flex items-center space-x-2 transition-colors ${
                    viewMode === 'grid' ?'bg-primary text-primary-foreground' :'bg-input text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name="Grid3X3" size={16} />
                  <span className="hidden sm:inline">Grid</span>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-2 flex items-center space-x-2 transition-colors ${
                    viewMode === 'list' ?'bg-primary text-primary-foreground' :'bg-input text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name="List" size={16} />
                  <span className="hidden sm:inline">List</span>
                </button>
              </div>
            </div>
          </div>

          {/* Categories Grid/List */}
          {filteredAndSortedCategories?.length > 0 ? (
            <div className={
              viewMode === 'grid' ?'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' :'space-y-4'
            }>
              {filteredAndSortedCategories?.map((category) => (
                <CategoryCard
                  key={category?.id}
                  category={category}
                  onEdit={handleEditCategory}
                  onDelete={handleDeleteCategory}
                />
              ))}
            </div>
          ) : (
            /* Empty State */
            (<div className="text-center py-16">
              <Icon name="Tags" size={64} className="text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                {searchQuery ? 'No categories found' : 'No categories yet'}
              </h3>
              <p className="text-muted-foreground mb-6">
                {searchQuery 
                  ? `No categories match "${searchQuery}". Try a different search term.`
                  : 'Create your first category to start organizing your expenses.'
                }
              </p>
              {!searchQuery && (
                <Button
                  variant="default"
                  onClick={handleAddCategory}
                  iconName="Plus"
                >
                  Create First Category
                </Button>
              )}
            </div>)
          )}

          {/* Quick Stats */}
          {categories?.length > 0 && (
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-card border border-border rounded-lg">
                <p className="text-2xl font-bold text-foreground">{categories?.length}</p>
                <p className="text-sm text-muted-foreground">Total Categories</p>
              </div>
              <div className="text-center p-4 bg-card border border-border rounded-lg">
                <p className="text-2xl font-bold text-foreground">
                  {categories?.reduce((sum, cat) => sum + cat?.itemCount, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Total Items</p>
              </div>
              <div className="text-center p-4 bg-card border border-border rounded-lg">
                <p className="text-2xl font-bold text-foreground">
                  ${categories?.reduce((sum, cat) => sum + cat?.totalSpent, 0)?.toFixed(2)}
                </p>
                <p className="text-sm text-muted-foreground">Total Spent</p>
              </div>
              <div className="text-center p-4 bg-card border border-border rounded-lg">
                <p className="text-2xl font-bold text-foreground">
                  {categories?.filter(cat => !cat?.isDefault)?.length}
                </p>
                <p className="text-sm text-muted-foreground">Custom Categories</p>
              </div>
            </div>
          )}
        </div>
      </main>
      {/* Modals */}
      <CategoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveCategory}
        category={editingCategory}
        existingCategories={categories}
      />
      <BulkEditModal
        isOpen={isBulkEditOpen}
        onClose={() => setIsBulkEditOpen(false)}
        categories={categories}
        onBulkAction={handleBulkAction}
      />
      {/* Analytics Modal */}
      {isAnalyticsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-card border border-border rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-lg font-semibold text-foreground">Category Analytics</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsAnalyticsOpen(false)}
                iconName="X"
                className="h-8 w-8"
              />
            </div>
            <div className="p-6">
              <CategoryAnalytics categories={categories} />
            </div>
          </div>
        </div>
      )}
      <FloatingActionButton />
    </div>
  );
};

export default CategoriesManagement;