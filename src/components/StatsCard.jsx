import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatsCard = ({ title, value, change, changeType, icon: Icon }) => {
  const isPositive = changeType === 'positive';

  return (
    <div className="surface p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-dark-text-secondary mb-1">{title}</p>
          <p className="text-2xl font-bold text-dark-text-primary">{value}</p>
        </div>
        <div className="w-12 h-12 bg-dark-primary/10 rounded-lg flex items-center justify-center">
          <Icon className="w-6 h-6 text-dark-primary" />
        </div>
      </div>
      <div className="flex items-center mt-4">
        {isPositive ? (
          <TrendingUp className="w-4 h-4 text-dark-accent mr-1" />
        ) : (
          <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
        )}
        <span className={`text-sm ${isPositive ? 'text-dark-accent' : 'text-red-500'}`}>
          {change}
        </span>
        <span className="text-sm text-dark-text-secondary ml-1">vs last month</span>
      </div>
    </div>
  );
};

export default StatsCard;