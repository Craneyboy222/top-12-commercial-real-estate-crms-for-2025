import React from 'react';
import { ChevronRightIcon } from '@heroicons/react/solid';

interface BreadcrumbProps {
  items: { label: string; href: string }[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1">
        {items.map((item, index) => (
          <li key={index} className="inline-flex items-center">
            <a href={item.href} className="text-sm font-medium text-gray-700 hover:text-gray-900">
              {item.label}
            </a>
            {index < items.length - 1 && <ChevronRightIcon className="ml-1 h-5 w-5 text-gray-500" />}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;