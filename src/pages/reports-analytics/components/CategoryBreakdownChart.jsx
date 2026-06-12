import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { formatIndianPrice } from '../../../utils';

const CategoryBreakdownChart = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const COLORS = [
    'var(--color-primary)',
    'var(--color-success)',
    'var(--color-warning)',
    'var(--color-error)',
    'var(--color-accent)',
    '#8B5CF6',
    '#F97316',
    '#06B6D4'
  ];

  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(null);
  };

  const formatTooltip = (value, name) => {
    const total = data?.reduce((sum, item) => sum + item?.amount, 0);
    const percentage = ((value / total) * 100)?.toFixed(1);
    return [`${formatIndianPrice(value)} (${percentage}%)`, name];
  };

  const total = data?.reduce((sum, item) => sum + item?.amount, 0);

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Category Breakdown</h3>
        <div className="text-sm text-muted-foreground">
          Total: {formatIndianPrice(total)}
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={80}
                innerRadius={40}
                paddingAngle={2}
                dataKey="amount"
                onMouseEnter={onPieEnter}
                onMouseLeave={onPieLeave}
              >
                {data?.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={COLORS?.[index % COLORS?.length]}
                    stroke={activeIndex === index ? '#fff' : 'none'}
                    strokeWidth={activeIndex === index ? 2 : 0}
                  />
                ))}
              </Pie>
              <Tooltip formatter={formatTooltip} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Category List */}
        <div className="space-y-3">
          {data?.map((category, index) => {
            const percentage = ((category?.amount / total) * 100)?.toFixed(1);
            return (
              <div 
                key={category?.name}
                className="flex items-center justify-between p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors cursor-pointer"
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: COLORS?.[index % COLORS?.length] }}
                  />
                  <div>
                    <div className="font-medium text-foreground">{category?.name}</div>
                    <div className="text-sm text-muted-foreground">{category?.items} items</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-foreground">{formatIndianPrice(category?.amount)}</div>
                  <div className="text-sm text-muted-foreground">{percentage}%</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryBreakdownChart;