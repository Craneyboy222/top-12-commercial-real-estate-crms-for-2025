import React, { FC } from 'react';
import { Bar } from 'react-chartjs-2';

interface BarChartProps {
  data: any;
  options?: any;
}

const BarChart: FC<BarChartProps> = ({ data, options }) => {
  return (
    <div className="chart-container">
      <Bar data={data} options={options} />
    </div>
  );
};

export default BarChart;
