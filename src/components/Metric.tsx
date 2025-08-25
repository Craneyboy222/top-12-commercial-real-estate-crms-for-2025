import React, { FC } from 'react';

interface MetricProps {
  label: string;
  value: number;
}

const Metric: FC<MetricProps> = ({ label, value }) => {
  return (
    <div className="flex flex-col items-center">
      <span className="text-lg font-semibold text-gray-700">{value}</span>
      <span className="text-sm text-gray-500">{label}</span>
    </div>
  );
};

export default Metric;
