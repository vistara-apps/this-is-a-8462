import React from 'react';

const ProcessingChart = () => {
  const data = [
    { day: 'Mon', processed: 45 },
    { day: 'Tue', processed: 52 },
    { day: 'Wed', processed: 38 },
    { day: 'Thu', processed: 61 },
    { day: 'Fri', processed: 55 },
    { day: 'Sat', processed: 28 },
    { day: 'Sun', processed: 33 },
  ];

  const maxValue = Math.max(...data.map(d => d.processed));

  return (
    <div className="surface p-6">
      <h3 className="text-lg font-semibold text-dark-text-primary mb-4">Weekly Processing</h3>
      <div className="flex items-end space-x-2 h-32">
        {data.map((item, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
            <div
              className="w-full bg-dark-primary rounded-t-sm"
              style={{
                height: `${(item.processed / maxValue) * 100}%`,
                minHeight: '4px',
              }}
            />
            <span className="text-xs text-dark-text-secondary mt-2">{item.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProcessingChart;