import React from 'react';


const TopItemsList = ({ data }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Top Items</h3>
        <div className="text-sm text-muted-foreground">
          Most purchased
        </div>
      </div>
      <div className="space-y-4">
        {data?.map((item, index) => (
          <div key={item?.name} className="flex items-center justify-between p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                {index + 1}
              </div>
              <div>
                <div className="font-medium text-foreground">{item?.name}</div>
                <div className="text-sm text-muted-foreground">{item?.category}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-foreground">${item?.totalSpent?.toFixed(2)}</div>
              <div className="text-sm text-muted-foreground">{item?.quantity} purchases</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">
              {data?.reduce((sum, item) => sum + item?.quantity, 0)}
            </div>
            <div className="text-sm text-muted-foreground">Total purchases</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">
              ${data?.reduce((sum, item) => sum + item?.totalSpent, 0)?.toFixed(2)}
            </div>
            <div className="text-sm text-muted-foreground">Total spent</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopItemsList;