import React from 'react';
import { useSelector } from 'react-redux';
import { selectBookmarks } from '../store/bookmarksSlice';
import CRMList from '../components/CRMList';
import { selectUserReviews } from '../store/reviewsSlice';
import ReviewList from '../components/ReviewList';

const DashboardPage: React.FC = () => {
  const bookmarks = useSelector(selectBookmarks);
  const reviews = useSelector(selectUserReviews);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <h2 className="text-xl font-semibold mb-2">Bookmarked CRMs</h2>
      <CRMList crms={bookmarks} />
      <h2 className="text-xl font-semibold mb-2 mt-4">Your Reviews</h2>
      <ReviewList reviews={reviews} />
    </div>
  );
};

export default DashboardPage;