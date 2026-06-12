import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const BulkEditModal = ({ isOpen, onClose, categories, onBulkAction }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [bulkAction, setBulkAction] = useState('');
  const [mergeTarget, setMergeTarget] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setSelectedCategories([]);
      setBulkAction('');
      setMergeTarget('');
    }
  }, [isOpen]);

  const handleCategoryToggle = (categoryId) => {
    setSelectedCategories(prev => 
      prev?.includes(categoryId)
        ? prev?.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleSelectAll = () => {
    const editableCategories = categories?.filter(cat => !cat?.isDefault);
    if (selectedCategories?.length === editableCategories?.length) {
      setSelectedCategories([]);
    } else {
      setSelectedCategories(editableCategories?.map(cat => cat?.id));
    }
  };

  const handleBulkAction = () => {
    if (selectedCategories?.length === 0) return;

    const actionData = {
      action: bulkAction,
      categoryIds: selectedCategories,
      mergeTarget: bulkAction === 'merge' ? mergeTarget : null
    };

    onBulkAction(actionData);
    onClose();
  };

  const canExecuteAction = () => {
    if (selectedCategories?.length === 0) return false;
    if (bulkAction === 'merge' && (!mergeTarget || selectedCategories?.includes(mergeTarget))) return false;
    return bulkAction !== '';
  };

  const editableCategories = categories?.filter(cat => !cat?.isDefault);
  const selectedCount = selectedCategories?.length;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-card border border-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Bulk Edit Categories</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
            className="h-8 w-8"
          />
        </div>

        <div className="p-6 space-y-6">
          {/* Selection Summary */}
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-sm text-foreground">
              {selectedCount} of {editableCategories?.length} categories selected
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSelectAll}
            >
              {selectedCount === editableCategories?.length ? 'Deselect All' : 'Select All'}
            </Button>
          </div>

          {/* Category Selection */}
          <div className="space-y-2">
            <h3 className="font-medium text-foreground">Select Categories</h3>
            <div className="max-h-48 overflow-y-auto space-y-2 border border-border rounded-lg p-3">
              {editableCategories?.map((category) => (
                <div key={category?.id} className="flex items-center space-x-3 p-2 hover:bg-muted rounded">
                  <Checkbox
                    checked={selectedCategories?.includes(category?.id)}
                    onChange={() => handleCategoryToggle(category?.id)}
                  />
                  <div className="flex items-center space-x-2 flex-1">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: category?.color }}
                    />
                    <span className="text-sm text-foreground">{category?.name}</span>
                    {category?.icon && (
                      <Icon name={category?.icon} size={14} className="text-muted-foreground" />
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {category?.itemCount} items • ${category?.totalSpent?.toFixed(2)}
                  </div>
                </div>
              ))}
              
              {editableCategories?.length === 0 && (
                <div className="text-center py-4">
                  <p className="text-sm text-muted-foreground">No editable categories available</p>
                </div>
              )}
            </div>
          </div>

          {/* Bulk Actions */}
          {selectedCount > 0 && (
            <div className="space-y-4">
              <h3 className="font-medium text-foreground">Choose Action</h3>
              
              <div className="space-y-3">
                {/* Delete Action */}
                <div 
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    bulkAction === 'delete' 
                      ? 'border-error bg-error/5' :'border-border hover:border-muted-foreground'
                  }`}
                  onClick={() => setBulkAction('delete')}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      bulkAction === 'delete' ? 'border-error bg-error' : 'border-border'
                    }`} />
                    <div>
                      <p className="font-medium text-foreground">Delete Categories</p>
                      <p className="text-sm text-muted-foreground">
                        Permanently remove selected categories and reassign their items to "Uncategorized"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Merge Action */}
                <div 
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    bulkAction === 'merge' ?'border-primary bg-primary/5' :'border-border hover:border-muted-foreground'
                  }`}
                  onClick={() => setBulkAction('merge')}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      bulkAction === 'merge' ? 'border-primary bg-primary' : 'border-border'
                    }`} />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">Merge Categories</p>
                      <p className="text-sm text-muted-foreground mb-2">
                        Combine selected categories into one target category
                      </p>
                      
                      {bulkAction === 'merge' && (
                        <select
                          value={mergeTarget}
                          onChange={(e) => setMergeTarget(e?.target?.value)}
                          className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                          onClick={(e) => e?.stopPropagation()}
                        >
                          <option value="">Select target category...</option>
                          {categories?.filter(cat => !selectedCategories?.includes(cat?.id))?.map(cat => (
                              <option key={cat?.id} value={cat?.id}>{cat?.name}</option>
                            ))
                          }
                        </select>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex space-x-3 pt-4 border-t border-border">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant={bulkAction === 'delete' ? 'destructive' : 'default'}
              onClick={handleBulkAction}
              disabled={!canExecuteAction()}
              className="flex-1"
            >
              {bulkAction === 'delete' && `Delete ${selectedCount} Categories`}
              {bulkAction === 'merge' && `Merge ${selectedCount} Categories`}
              {!bulkAction && 'Select Action'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkEditModal;