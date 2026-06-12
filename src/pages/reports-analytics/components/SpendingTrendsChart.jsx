import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatIndianPrice } from '../../../utils';

const SpendingTrendsChart = ({ data, timeRange }) => {
  const formatTooltip = (value, name) => {
    return [`${formatIndianPrice(value)}`, 'Amount Spent'];
  };

  const formatXAxisLabel = (tickItem) => {
    if (timeRange === 'week') {
      return new Date(tickItem)?.toLocaleDateString('en-US', { weekday: 'short' });
    } else if (timeRange === 'month') {
      return new Date(tickItem)?.toLocaleDateString('en-US', { day: 'numeric' });
    } else if (timeRange === 'quarter') {
      return new Date(tickItem)?.toLocaleDateString('en-US', { month: 'short' });
    }
    return new Date(tickItem)?.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Spending Trends</h3>
        <div className="text-sm text-muted-foreground">
          Total: {formatIndianPrice(data?.reduce((sum, item) => sum + item?.amount, 0))}
        </div>
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatXAxisLabel}
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis 
              tickFormatter={(value) => `₹${value}`}
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <Tooltip 
              formatter={formatTooltip}
              labelFormatter={(label) => new Date(label)?.toLocaleDateString()}
              contentStyle={{
                backgroundColor: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="amount" 
              stroke="var(--color-primary)" 
              strokeWidth={2}
              dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">
            {formatIndianPrice(data?.reduce((sum, item) => sum + item?.amount, 0) / data?.length)}
          </div>
          <div className="text-sm text-muted-foreground">Avg per {timeRange === 'week' ? 'day' : timeRange === 'month' ? 'day' : 'month'}</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-success">
            {formatIndianPrice(Math.max(...data?.map(item => item?.amount)))}
          </div>
          <div className="text-sm text-muted-foreground">Highest</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-warning">
            {formatIndianPrice(Math.min(...data?.map(item => item?.amount)))}
          </div>
          <div className="text-sm text-muted-foreground">Lowest</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">
            {data?.length}
          </div>
          <div className="text-sm text-muted-foreground">Shopping trips</div>
        </div>
      </div>
    </div>
  );
};

export default SpendingTrendsChart;