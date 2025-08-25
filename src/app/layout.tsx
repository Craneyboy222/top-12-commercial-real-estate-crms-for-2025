import React from 'react';

const Layout: React.FC = ({ children }) => {
  return (
    <div>
      <header>
        <h1>Enterprise CRM Platform</h1>
      </header>
      <main>{children}</main>
      <footer>
        <p>&copy; 2025 Enterprise Solutions Inc.</p>
      </footer>
    </div>
  );
};

export default Layout;