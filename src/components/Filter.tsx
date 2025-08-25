import React from 'react';

interface FilterProps {
  options: string[];
  onFilterChange: (selected: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  return (
    <div className="flex space-x-4">
      {options.map(option => (
        <button
          key={option}
          onClick={() => onFilterChange(option)}
          className="bg-gray-100 p-2 rounded hover:bg-gray-200 focus:outline-none"
          aria-label={`Filter by ${option}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Filter;