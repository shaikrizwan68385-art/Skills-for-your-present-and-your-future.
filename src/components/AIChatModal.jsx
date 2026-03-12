import React, { useState, useRef, useEffect } from 'react';
import './AIChatModal.css';

const AIChatModal = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: 'Hi there! I am your AI Assistant. How can I help you with your learning journey today?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    const userMessage = { id: Date.now(), sender: 'user', text: userText };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      let aiResponseText = '';
      const lowerText = userText.toLowerCase();

      // Robust local keyword matching engine using regex word boundaries
      if (/\b(hi|hello|hey|greetings|howdy)\b/i.test(lowerText)) {
        aiResponseText = "Hello there! I'm your local AI assistant. I can help recommend courses based on your interests. What would you like to build or learn today?";
      } 
      else if (/\b(python|data science|machine learning|ai|ml|artificial intelligence)\b/i.test(lowerText)) {
        aiResponseText = 'For data enthusiasts, I highly recommend starting with our "Python for Data Science" course, and then moving on to the "Machine Learning for Everybody" track. Both feature extensive YouTube playlists!';
      } 
      else if (/\b(java|spring|apna college|dsa|data structures|algorithms)\b/i.test(lowerText)) {
        aiResponseText = 'If you want to master Java, you should absolutely check out the "Apna College - Java Data Structures & Algorithms" course. It provides over 3 hours of carefully curated content.';
      } 
      else if (/\b(sql|database|db|postgres|mysql)\b/i.test(lowerText)) {
        aiResponseText = 'Data storage is crucial. The "Complete SQL Bootcamp 2024" is the best place to start learning relational databases.';
      } 
      else if (/\b(design|ui|ux|figma|user interface)\b/i.test(lowerText)) {
        aiResponseText = 'To create beautiful apps like this one, our new "Complete UI/UX Design from Zero to Hero" course teaches Figma and design theory from scratch!';
      } 
      else if (/\b(security|hack|cyber|ethical hacking|infosec)\b/i.test(lowerText)) {
        aiResponseText = 'Interested in protecting systems? Check out the "Complete Cyber Security Course" available in our catalog.';
      } 
      else if (/\b(market|seo|business|digital marketing|ads)\b/i.test(lowerText)) {
        aiResponseText = 'To grow an audience, our "Complete Digital Marketing Course" (focusing on SEO and ads) is highly rated by students.';
      }
      else if (/\b(web dev|html|css|react|frontend|backend|docker|typescript|ts)\b/i.test(lowerText)) {
        aiResponseText = 'For Web Development, the "Docker in 2 hours" course teaches DevOps, but you should also look at the "TypeScript Tutorial" to master modern frontend development.';
      }
      else if (/\b(buy|pay|purchase|cost|price|money|fee)\b/i.test(lowerText)) {
        aiResponseText = 'Our courses range from ₹1999 to ₹6499. You can securely purchase any course using Credit Card, PhonePe, or Google Pay by just clicking on the course card!';
      }
      else {
        aiResponseText = "That's an interesting topic! I specialize in guiding you through our course catalog. We have courses spanning Data Science, Programming (Java, Python), Web Dev, Design, Marketing, and Cybersecurity. What field interests you the most?";
      }

      setMessages((prev) => [...prev, { id: Date.now() + 1, sender: 'ai', text: aiResponseText }]);
      setIsTyping(false);

    }, 1200);
  };

  return (
    <div className="chat-modal-overlay" onClick={onClose}>
      <div className="chat-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="chat-modal-header">
          <div className="chat-modal-title">
            <span className="ai-icon">✨</span>
            <h3>AI Assistant</h3>
          </div>
          <button className="chat-close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="chat-messages-container">
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-message-wrapper ${msg.sender}`}>
              {msg.sender === 'ai' && <span className="message-avatar">✨</span>}
              <div className={`chat-message ${msg.sender}`}>
                <p>{msg.text}</p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="chat-message-wrapper ai">
              <span className="message-avatar">✨</span>
              <div className="chat-message ai typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="chat-input-form" onSubmit={handleSendMessage}>
          <input
            type="text"
            className="chat-input-field"
            placeholder="Type your message here..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="chat-send-btn" disabled={!inputValue.trim()}>
            Send 
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIChatModal;
