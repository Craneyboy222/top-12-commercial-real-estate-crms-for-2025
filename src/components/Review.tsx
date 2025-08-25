import React from 'react';
import { StarIcon } from '@heroicons/react/solid';

interface ReviewProps {
  username: string;
  rating: number;
  comment: string;
  date: string;
}

const Review: React.FC<ReviewProps> = ({ username, rating, comment, date }) => {
  return (
    <div className="border border-gray-300 rounded p-4 mb-4">
      <div className="flex items-center">
        <div className="text-lg font-semibold">{username}</div>
        <div className="ml-auto flex">
          {[...Array(5)].map((_, i) => (
            <StarIcon key={i} className={`h-5 w-5 ${i < rating ? 'text-yellow-500' : 'text-gray-300'}`} aria-hidden="true" />
          ))}
        </div>
      </div>
      <p className="text-sm text-gray-600 mt-1">{date}</p>
      <p className="mt-2 text-gray-800">{comment}</p>
    </div>
  );
};

export default Review;