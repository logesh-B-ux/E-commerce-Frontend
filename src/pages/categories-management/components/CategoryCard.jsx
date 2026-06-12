import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CategoryCard = ({ 
  category, 
  onEdit, 
  onDelete, 
  onReorder,
  isDragging = false,
  dragHandleProps = {}
}) => {
  const [showActions, setShowActions] = useState(false);

  const handleEdit = () => {
    onEdit(category);
    setShowActions(false);
  };

  const handleDelete = () => {
    onDelete(category?.id);
    setShowActions(false);
  };

  return (
    <div 
      className={`bg-card border border-border rounded-lg p-4 transition-all duration-200 ${
        isDragging ? 'shadow-lg scale-105 opacity-90' : 'hover:shadow-md'
      } ${showActions ? 'ring-2 ring-primary' : ''}`}
    >
      {/* Header with drag handle and actions */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          {/* Drag Handle */}
          <div 
            {...dragHandleProps}
            className="cursor-grab active:cursor-grabbing p-1 hover:bg-muted rounded"
          >
            <Icon name="GripVertical" size={16} className="text-muted-foreground" />
          </div>
          
          {/* Category Color and Name */}
          <div className="flex items-center space-x-2">
            <div 
              className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
              style={{ backgroundColor: category?.color }}
            />
            <h3 className="font-medium text-foreground">{category?.name}</h3>
            {category?.icon && (
              <Icon name={category?.icon} size={16} className="text-muted-foreground" />
            )}
          </div>
        </div>

        {/* Actions Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setShowActions(!showActions)}
          iconName="MoreVertical"
          className="h-8 w-8"
        />
      </div>
      {/* Category Stats */}
      <div className="grid grid-cols-2 gap-4 mb-3">
        <div className="text-center">
          <p className="text-2xl font-semibold text-foreground">{category?.itemCount}</p>
          <p className="text-xs text-muted-foreground">Items</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-semibold text-foreground">${category?.totalSpent?.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground">Total Spent</p>
        </div>
      </div>
      {/* Recent Items */}
      {category?.recentItems && category?.recentItems?.length > 0 && (
        <div className="mb-3">
          <p className="text-xs font-medium text-muted-foreground mb-2">Recent Items:</p>
          <div className="flex flex-wrap gap-1">
            {category?.recentItems?.slice(0, 3)?.map((item, index) => (
              <span 
                key={index}
                className="inline-block px-2 py-1 bg-muted text-xs text-muted-foreground rounded-md"
              >
                {item}
              </span>
            ))}
            {category?.recentItems?.length > 3 && (
              <span className="inline-block px-2 py-1 bg-muted text-xs text-muted-foreground rounded-md">
                +{category?.recentItems?.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}
      {/* Category Description */}
      {category?.description && (
        <p className="text-sm text-muted-foreground mb-3">{category?.description}</p>
      )}
      {/* Action Buttons */}
      {showActions && (
        <div className="flex space-x-2 pt-3 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            onClick={handleEdit}
            iconName="Edit2"
            className="flex-1"
          >
            Edit
          </Button>
          {!category?.isDefault && (
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDelete}
              iconName="Trash2"
              className="flex-1"
            >
              Delete
            </Button>
          )}
        </div>
      )}
      {/* Default Category Badge */}
      {category?.isDefault && (
        <div className="flex items-center justify-center pt-3 border-t border-border">
          <span className="inline-flex items-center px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
            <Icon name="Shield" size={12} className="mr-1" />
            Default Category
          </span>
        </div>
      )}
    </div>
  );
};

export default CategoryCard;