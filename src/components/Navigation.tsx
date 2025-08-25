import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-white shadow-md">
      <ul className="flex space-x-4 p-4">
        <li><Link to="/" className="text-blue-600 hover:underline">Home</Link></li>
        <li><Link to="/crms" className="text-blue-600 hover:underline">CRMs</Link></li>
        <li><Link to="/dashboard" className="text-blue-600 hover:underline">Dashboard</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;