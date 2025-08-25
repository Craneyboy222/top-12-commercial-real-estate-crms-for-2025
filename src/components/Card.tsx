import React from 'react';

interface CardProps {
  title: string;
  content: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, content }) => {
  return (
    <div className="border rounded shadow-md p-4 bg-white">
      <h2 className="text-lg font-bold mb-2">{title}</h2>
      <div>
        {content}
      </div>
    </div>
  );
};

export default Card;