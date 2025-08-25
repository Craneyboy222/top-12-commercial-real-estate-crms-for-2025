import React from 'react';
import { useSelector } from 'react-redux';
import { selectAnalyticsData } from '../store/analyticsSlice';
import AnalyticsChart from '../components/AnalyticsChart';

const AdminAnalyticsPage: React.FC = () => {
  const analyticsData = useSelector(selectAnalyticsData);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Analytics</h1>
      <AnalyticsChart data={analyticsData} />
    </div>
  );
};

export default AdminAnalyticsPage;