import React from 'react';
import classNames from 'classnames';

interface SpinnerProps {
  size?: 'small' | 'medium' | 'large';
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'medium' }) => {
  const spinnerClasses = classNames('animate-spin', {
    'h-4 w-4': size === 'small',
    'h-6 w-6': size === 'medium',
    'h-8 w-8': size === 'large',
  });

  return (
    <svg className={spinnerClasses} fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
    </svg>
  );
};

export default Spinner;