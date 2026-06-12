import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const ExportSection = ({ onExport }) => {
  const [exportConfig, setExportConfig] = useState({
    format: 'csv',
    dateRange: 'month',
    categories: 'all',
    startDate: '',
    endDate: ''
  });

  const formatOptions = [
    { value: 'csv', label: 'CSV File' },
    { value: 'pdf', label: 'PDF Report' },
    { value: 'excel', label: 'Excel Spreadsheet' }
  ];

  const dateRangeOptions = [
    { value: 'week', label: 'Last Week' },
    { value: 'month', label: 'Last Month' },
    { value: 'quarter', label: 'Last Quarter' },
    { value: 'year', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'fruits', label: 'Fruits' },
    { value: 'vegetables', label: 'Vegetables' },
    { value: 'dairy', label: 'Dairy' },
    { value: 'meat', label: 'Meat & Poultry' },
    { value: 'pantry', label: 'Pantry Items' },
    { value: 'beverages', label: 'Beverages' },
    { value: 'snacks', label: 'Snacks' },
    { value: 'frozen', label: 'Frozen Foods' }
  ];

  const handleExport = () => {
    // Mock export functionality
    const fileName = `grocery-expenses-${exportConfig?.dateRange}-${new Date()?.toISOString()?.split('T')?.[0]}.${exportConfig?.format}`;
    
    // Create mock CSV data
    const csvData = `Date,Item,Category,Quantity,Price,Total
2025-08-25,Bananas,Fruits,2 lbs,$2.99,$5.98
2025-08-25,Milk,Dairy,1 gallon,$3.49,$3.49
2025-08-24,Chicken Breast,Meat,2 lbs,$8.99,$17.98
2025-08-23,Bread,Pantry,1 loaf,$2.49,$2.49
2025-08-22,Apples,Fruits,3 lbs,$4.99,$4.99`;

    // Create and download file
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
    window.URL?.revokeObjectURL(url);

    if (onExport) {
      onExport(exportConfig);
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="Download" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Export Data</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Select
          label="Export Format"
          options={formatOptions}
          value={exportConfig?.format}
          onChange={(value) => setExportConfig(prev => ({ ...prev, format: value }))}
        />

        <Select
          label="Date Range"
          options={dateRangeOptions}
          value={exportConfig?.dateRange}
          onChange={(value) => setExportConfig(prev => ({ ...prev, dateRange: value }))}
        />

        {exportConfig?.dateRange === 'custom' && (
          <>
            <Input
              label="Start Date"
              type="date"
              value={exportConfig?.startDate}
              onChange={(e) => setExportConfig(prev => ({ ...prev, startDate: e?.target?.value }))}
            />
            <Input
              label="End Date"
              type="date"
              value={exportConfig?.endDate}
              onChange={(e) => setExportConfig(prev => ({ ...prev, endDate: e?.target?.value }))}
            />
          </>
        )}

        <Select
          label="Categories"
          options={categoryOptions}
          value={exportConfig?.categories}
          onChange={(value) => setExportConfig(prev => ({ ...prev, categories: value }))}
          className="md:col-span-2"
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="default"
          onClick={handleExport}
          iconName="Download"
          iconPosition="left"
          className="flex-1 sm:flex-none"
        >
          Export Report
        </Button>
        <Button
          variant="outline"
          iconName="Eye"
          iconPosition="left"
          className="flex-1 sm:flex-none"
        >
          Preview
        </Button>
      </div>
      <div className="mt-4 p-4 bg-muted rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-primary mt-0.5" />
          <div className="text-sm text-muted-foreground">
            <strong>Export includes:</strong> Item details, purchase dates, categories, quantities, prices, and totals. 
            Custom date ranges allow you to generate reports for specific periods.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportSection;