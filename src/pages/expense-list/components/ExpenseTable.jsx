import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { formatIndianPrice } from '../../../utils';

const ExpenseTable = ({ expenses, onEdit, onDelete, selectedItems, onSelectItem, onSelectAll, sortConfig, onSort }) => {
  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatPrice = (price) => {
    return formatIndianPrice(price);
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Fruits': 'bg-green-100 text-green-800',
      'Vegetables': 'bg-emerald-100 text-emerald-800',
      'Dairy': 'bg-blue-100 text-blue-800',
      'Meat': 'bg-red-100 text-red-800',
      'Bakery': 'bg-orange-100 text-orange-800',
      'Beverages': 'bg-purple-100 text-purple-800',
      'Snacks': 'bg-yellow-100 text-yellow-800',
      'Frozen': 'bg-cyan-100 text-cyan-800',
      'Pantry': 'bg-gray-100 text-gray-800',
      'Other': 'bg-slate-100 text-slate-800'
    };
    return colors?.[category] || colors?.['Other'];
  };

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const isAllSelected = expenses?.length > 0 && expenses?.every(expense => selectedItems?.includes(expense?.id));
  const isIndeterminate = selectedItems?.length > 0 && !isAllSelected;

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="w-12 px-4 py-3">
                <div className="flex items-center justify-center">
                  <button
                    onClick={onSelectAll}
                    className="flex items-center justify-center"
                  >
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                      isAllSelected 
                        ? 'bg-primary border-primary' 
                        : isIndeterminate
                        ? 'bg-primary/50 border-primary' :'border-border hover:border-primary'
                    }`}>
                      {isAllSelected && <Icon name="Check" size={12} color="white" />}
                      {isIndeterminate && <Icon name="Minus" size={12} color="white" />}
                    </div>
                  </button>
                </div>
              </th>
              
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('itemName')}
                  className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <span>Item Name</span>
                  <Icon name={getSortIcon('itemName')} size={14} />
                </button>
              </th>
              
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('category')}
                  className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <span>Category</span>
                  <Icon name={getSortIcon('category')} size={14} />
                </button>
              </th>
              
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('quantity')}
                  className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <span>Quantity</span>
                  <Icon name={getSortIcon('quantity')} size={14} />
                </button>
              </th>
              
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('price')}
                  className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <span>Price</span>
                  <Icon name={getSortIcon('price')} size={14} />
                </button>
              </th>
              
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('date')}
                  className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <span>Date</span>
                  <Icon name={getSortIcon('date')} size={14} />
                </button>
              </th>
              
              <th className="text-left px-4 py-3">
                <span className="text-sm font-medium text-muted-foreground">Store</span>
              </th>
              
              <th className="w-24 px-4 py-3">
                <span className="text-sm font-medium text-muted-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-border">
            {expenses?.map((expense) => (
              <tr
                key={expense?.id}
                className={`hover:bg-muted/30 transition-colors ${
                  selectedItems?.includes(expense?.id) ? 'bg-primary/5' : ''
                }`}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center">
                    <button
                      onClick={() => onSelectItem(expense?.id)}
                      className="flex items-center justify-center"
                    >
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        selectedItems?.includes(expense?.id)
                          ? 'bg-primary border-primary' :'border-border hover:border-primary'
                      }`}>
                        {selectedItems?.includes(expense?.id) && <Icon name="Check" size={12} color="white" />}
                      </div>
                    </button>
                  </div>
                </td>
                
                <td className="px-4 py-3">
                  <span className="font-medium text-foreground">{expense?.itemName}</span>
                </td>
                
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(expense?.category)}`}>
                    {expense?.category}
                  </span>
                </td>
                
                <td className="px-4 py-3">
                  <span className="text-muted-foreground">{expense?.quantity}</span>
                </td>
                
                <td className="px-4 py-3">
                  <span className="font-semibold text-foreground">{formatPrice(expense?.price)}</span>
                </td>
                
                <td className="px-4 py-3">
                  <span className="text-muted-foreground">{formatDate(expense?.date)}</span>
                </td>
                
                <td className="px-4 py-3">
                  <span className="text-muted-foreground">{expense?.store || '-'}</span>
                </td>
                
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(expense)}
                      iconName="Edit2"
                      className="h-8 w-8"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(expense?.id)}
                      iconName="Trash2"
                      className="h-8 w-8 text-error hover:text-error"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {expenses?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Receipt" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No expenses found</h3>
          <p className="text-muted-foreground">Try adjusting your filters or add a new expense.</p>
        </div>
      )}
    </div>
  );
};

export default ExpenseTable;