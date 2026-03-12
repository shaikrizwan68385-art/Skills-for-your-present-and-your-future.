import React from 'react';
import './Navbar.css';

const Navbar = ({ onLoginClick, onSignupClick, onAIAssistantClick, searchQuery, setSearchQuery }) => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <a href="/" className="logo">
          learning for bregineer
        </a>
        <button className="ai-assistant-btn" onClick={onAIAssistantClick}>
          ✨ AI Assistant
        </button>
      </div>

      <div className="navbar-center">
        <div className="search-bar">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input 
            type="text" 
            placeholder="Search for courses, skills, or topics..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="navbar-right">
        <button className="button button-ghost">Home</button>
        <button className="icon-button" aria-label="Cart">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
        </button>
        <button className="button button-secondary" onClick={onLoginClick}>Log in</button>
        <button className="button button-primary" onClick={onSignupClick}>Sign up</button>
      </div>
    </nav>
  );
};

export default Navbar;
