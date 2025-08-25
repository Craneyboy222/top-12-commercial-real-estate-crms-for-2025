import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

interface RatingProps {
  initialRating?: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ initialRating = 0, onRate }) => {
  const [rating, setRating] = useState(initialRating);

  const handleRating = (rate: number) => {
    setRating(rate);
    onRate(rate);
  };

  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          onClick={() => handleRating(star)}
          className={star <= rating ? 'text-yellow-500' : 'text-gray-300'}
          aria-label={`Rate ${star} stars`}
        >
          <FaStar />
        </button>
      ))}
    </div>
  );
};

export default Rating;