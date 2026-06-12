import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkActionBar = ({ selectedCount, onDelete, onExport, onClearSelection }) => {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg z-30 lg:relative lg:bottom-auto lg:shadow-none lg:border lg:rounded-lg lg:mb-4">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-full">
            <Icon name="Check" size={16} color="white" />
          </div>
          <span className="font-medium text-foreground">
            {selectedCount} item{selectedCount !== 1 ? 's' : ''} selected
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onExport}
            iconName="Download"
            className="hidden sm:flex"
          >
            Export
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={onDelete}
            iconName="Trash2"
            className="text-error hover:text-error"
          >
            Delete
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            iconName="X"
          >
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BulkActionBar;