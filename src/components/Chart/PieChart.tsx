import React from 'react';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import { ChartData, ChartOptions } from 'chart.js';
import { useWindowSize } from '../../hooks/useWindowSize';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: ChartOptions<'pie'>;
}

const PieChart: React.FC<PieChartProps> = ({ data, options }) => {
  const { width } = useWindowSize();

  const defaultOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.raw || 0;
            return `${label}: ${value}%`;
          }
        }
      }
    },
    ...options,
  };

  return (
    <div role="img" aria-label="Pie chart visualizing CRM data">
      <Pie data={data} options={defaultOptions} width={width < 640 ? width - 40 : 600} />
    </div>
  );
};

export default PieChart;