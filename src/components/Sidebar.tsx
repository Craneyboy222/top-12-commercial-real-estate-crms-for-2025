import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-100 p-4 shadow-md">
      <ul>
        <li className="mb-2"><a href="#" className="text-gray-800 hover:text-blue-600">Dashboard</a></li>
        <li className="mb-2"><a href="#" className="text-gray-800 hover:text-blue-600">Bookmarks</a></li>
        <li className="mb-2"><a href="#" className="text-gray-800 hover:text-blue-600">Reviews</a></li>
      </ul>
    </aside>
  );
};

export default Sidebar;