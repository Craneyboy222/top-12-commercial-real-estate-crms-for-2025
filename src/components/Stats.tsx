import React, { FC } from 'react';

interface StatsProps {
  title: string;
  value: number;
  description: string;
}

const Stats: FC<StatsProps> = ({ title, value, description }) => {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <div className="mt-1 text-3xl font-semibold text-gray-900">{value}</div>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  );
};

export default Stats;
