import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ExpenseList from './pages/expense-list';
import ExpenseDashboard from './pages/expense-dashboard';
import CategoriesManagement from './pages/categories-management';
import AddEditExpense from './pages/add-edit-expense';
import ReportsAnalytics from './pages/reports-analytics';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AddEditExpense />} />
        <Route path="/expense-list" element={<ExpenseList />} />
        <Route path="/expense-dashboard" element={<ExpenseDashboard />} />
        <Route path="/categories-management" element={<CategoriesManagement />} />
        <Route path="/add-edit-expense" element={<AddEditExpense />} />
        <Route path="/reports-analytics" element={<ReportsAnalytics />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
