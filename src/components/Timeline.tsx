import React, { FC } from 'react';

interface TimelineItem {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: FC<TimelineProps> = ({ items }) => {
  return (
    <div className="timeline">
      {items.map((item, index) => (
        <div key={index} className="mb-8 flex justify-between items-center w-full">
          <div className="order-1 w-5/12"></div>
          <div className="z-20 flex items-center order-1 bg-gray-800 shadow-xl w-8 h-8 rounded-full">
            <h1 className="mx-auto font-semibold text-lg text-white">{index + 1}</h1>
          </div>
          <div className="order-1 bg-gray-200 rounded-lg shadow-xl w-5/12 px-6 py-4">
            <h3 className="mb-3 font-bold text-gray-800 text-xl">{item.title}</h3>
            <p className="text-sm leading-snug tracking-wide text-gray-900 text-opacity-100">
              {item.description}
            </p>
            <span className="text-sm text-gray-500">{item.date}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
