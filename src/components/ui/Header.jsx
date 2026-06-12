import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ contextualActions = [] }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { path: '/expense-dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { path: '/add-edit-expense', label: 'Add Expense', icon: 'Plus' },
    { path: '/expense-list', label: 'Expenses', icon: 'List' },
    { path: '/reports-analytics', label: 'Reports', icon: 'BarChart3' },
    { path: '/categories-management', label: 'Categories', icon: 'Tags' },
  ];

  const isActivePath = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo */}
        <Link to="/expense-dashboard" className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <Icon name="Receipt" size={20} color="white" />
          </div>
          <span className="text-xl font-semibold text-foreground">GroceryTracker</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 ease-out ${
                isActivePath(item?.path)
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name={item?.icon} size={16} />
              <span>{item?.label}</span>
            </Link>
          ))}
        </nav>

        {/* Contextual Actions & Mobile Menu Button */}
        <div className="flex items-center space-x-2">
          {/* Contextual Actions */}
          {contextualActions?.map((action, index) => (
            <Button
              key={index}
              variant={action?.variant || 'ghost'}
              size="sm"
              onClick={action?.onClick}
              iconName={action?.icon}
              className="hidden sm:flex"
            >
              {action?.label}
            </Button>
          ))}

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMobileMenu}
            className="lg:hidden"
            iconName={isMobileMenuOpen ? 'X' : 'Menu'}
          />
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-card border-b border-border">
          <nav className="px-4 py-2 space-y-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-3 py-3 rounded-md text-sm font-medium transition-colors duration-150 ease-out ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={18} />
                <span>{item?.label}</span>
              </Link>
            ))}
            
            {/* Mobile Contextual Actions */}
            {contextualActions?.length > 0 && (
              <div className="pt-2 mt-2 border-t border-border space-y-1">
                {contextualActions?.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      action?.onClick();
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center space-x-3 w-full px-3 py-3 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-150 ease-out"
                  >
                    {action?.icon && <Icon name={action?.icon} size={18} />}
                    <span>{action?.label}</span>
                  </button>
                ))}
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;