import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="app-header">
      <h1 className="app-title">Wahala Sorter</h1>
      <p className="app-tagline">Sort the pile. Win the day.</p>
      <style>{`
        .app-header {
          border-bottom: 2px solid var(--text-primary);
          padding-bottom: 1rem;
        }
        .app-title {
          font-size: 2.5rem;
          font-weight: 900;
          line-height: 1;
          margin-bottom: 0.25rem;
        }
        .app-tagline {
          font-family: var(--font-mono);
          font-size: 0.9rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }
      `}</style>
    </header>
  );
};

export default Header;
