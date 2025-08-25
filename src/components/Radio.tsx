import React from 'react';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  id: string;
}

const Radio: React.FC<RadioProps> = ({ label, id, name, ...props }) => {
  return (
    <div className="flex items-center mb-4">
      <input
        id={id}
        name={name}
        type="radio"
        {...props}
        className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
      />
      <label htmlFor={id} className="ml-3 block text-sm text-gray-900">
        {label}
      </label>
    </div>
  );
};

export default Radio;
