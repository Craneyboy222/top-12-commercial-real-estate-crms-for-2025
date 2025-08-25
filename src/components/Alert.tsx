import React from 'react';
import { ExclamationCircleIcon } from '@heroicons/react/solid';
import classNames from 'classnames';

interface AlertProps {
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  onClose: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const alertClasses = classNames('p-4 rounded', {
    'bg-green-100 text-green-700': type === 'success',
    'bg-red-100 text-red-700': type === 'error',
    'bg-blue-100 text-blue-700': type === 'info',
    'bg-yellow-100 text-yellow-700': type === 'warning',
  });

  return (
    <div className={alertClasses} role="alert" aria-live="assertive">
      <div className="flex">
        <div className="flex-shrink-0">
          <ExclamationCircleIcon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="ml-3">
          <p className="text-sm">{message}</p>
        </div>
        <div className="ml-auto pl-3">
          <button type="button" onClick={onClose} className="focus:outline-none">
            <span className="sr-only">Close</span>
            <ExclamationCircleIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Alert;