import React, { useState, useEffect } from 'react';
import './AuthModal.css';

const AuthModal = ({ type: initialType, onClose }) => {
  const [type, setType] = useState(initialType);
  const isLogin = type === 'login';
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  // Keep internal state synced if parent changes the prop
  useEffect(() => {
    setType(initialType);
  }, [initialType]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!isLogin) {
      // Simulate signup action and switch to login
      alert('Sign up successful! Please log in.');
      setType('login');
      // Clear sensitive fields
      setPassword('');
      setName('');
    } else {
      // Simulate login action
      console.log('Login with', { email, password });
      alert('Successfully logged in!');
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content auth-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2 className="modal-title">{isLogin ? 'Log In to Your Account' : 'Sign Up and Start Learning'}</h2>
        
        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <input 
              type="text" 
              className="input-field" 
              placeholder="Full Name" 
              value={name}
              onChange={e => setName(e.target.value)}
              required 
            />
          )}
          <input 
            type="email" 
            className="input-field" 
            placeholder="Email" 
            value={email}
            onChange={e => setEmail(e.target.value)}
            required 
          />
          <input 
            type="password" 
            className="input-field" 
            placeholder="Password" 
            value={password}
            onChange={e => setPassword(e.target.value)}
            required 
          />
          
          <button type="submit" className="button button-primary auth-submit-btn">
            {isLogin ? 'Log In' : 'Sign Up'}
          </button>
        </form>

        <div className="auth-footer">
          {isLogin ? (
            <p>Don't have an account? <span className="auth-link" onClick={() => setType('signup')}>Sign up</span></p>
          ) : (
            <p>Already have an account? <span className="auth-link" onClick={() => setType('login')}>Log in</span></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
