import React from 'react';
import Button from '../../../components/ui/Button';

const TimeRangeSelector = ({ selectedRange, onRangeChange }) => {
  const timeRanges = [
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
    { value: 'quarter', label: 'Quarter' },
    { value: 'year', label: 'Year' }
  ];

  return (
    <div className="flex items-center space-x-2 bg-muted rounded-lg p-1">
      {timeRanges?.map((range) => (
        <Button
          key={range?.value}
          variant={selectedRange === range?.value ? 'default' : 'ghost'}
          size="sm"
          onClick={() => onRangeChange(range?.value)}
          className="text-xs"
        >
          {range?.label}
        </Button>
      ))}
    </div>
  );
};

export default TimeRangeSelector;