import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';
import { ChartData, ChartOptions } from 'chart.js';
import { useWindowSize } from '../../hooks/useWindowSize';

interface AreaChartProps {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options }) => {
  const { width } = useWindowSize();

  const defaultOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      }
    },
    elements: {
      line: {
        tension: 0.4,
        borderWidth: 2,
        fill: 'start',
      },
      point: {
        radius: 0,
      },
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Time',
        },
      },
      y: {
        display: true,
        title: {
          display: true,
          text: 'Engagement',
        },
      },
    },
    ...options,
  };

  return (
    <div role="img" aria-label="Area chart showing user engagement over time">
      <Line data={data} options={defaultOptions} width={width < 640 ? width - 40 : 600} />
    </div>
  );
};

export default AreaChart;