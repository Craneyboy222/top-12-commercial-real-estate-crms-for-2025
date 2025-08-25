import React, { FC } from 'react';
import { Line } from 'react-chartjs-2';

interface LineChartProps {
  data: any;
  options?: any;
}

const LineChart: FC<LineChartProps> = ({ data, options }) => {
  return (
    <div className="chart-container">
      <Line data={data} options={options} />
    </div>
  );
};

export default LineChart;
