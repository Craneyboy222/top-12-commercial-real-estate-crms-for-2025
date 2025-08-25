import React from 'react';

interface SortProps {
  options: string[];
  onSortChange: (selected: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  return (
    <select
      onChange={(e) => onSortChange(e.target.value)}
      className="border p-2 rounded focus:outline-none"
      aria-label="Sort Options"
    >
      {options.map(option => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default Sort;