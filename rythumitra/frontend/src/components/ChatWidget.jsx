import React, { useState, useEffect, useRef } from 'react';
import api from '../api/axios';

const ChatWidget = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Namaste! 🙏 I am your RythuMitra AI. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const res = await api.post('/chatbot', { message: userMessage });
      setMessages((prev) => [...prev, { role: 'bot', text: res.data.data.reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'bot', text: 'I am offline for a moment. Please try again soon. 😔' }]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="chatbot-widget-container animate-fade-up">
      <div className="chatbot-widget-header">
        <div className="flex align-center gap-2">
          <span>🌱</span>
          <h3>RythuMitra AI</h3>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1.25rem' }}>×</button>
      </div>
      
      <div className="chatbot-widget-body">
        {messages.map((msg, idx) => (
          <div key={idx} className={`chatbot-mini-bubble ${msg.role}`}>
            {msg.text}
          </div>
        ))}
        {loading && (
          <div className="chatbot-mini-bubble bot">
            <div className="typing-indicator">
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chatbot-widget-footer">
        <form className="chatbot-widget-input-group" onSubmit={handleSend}>
          <input 
            type="text" 
            className="chatbot-widget-input" 
            placeholder="Type your question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button type="submit" className="btn btn-primary btn-sm" style={{ padding: '0.4rem 0.8rem', borderRadius: '50%' }} disabled={loading}>
            {loading ? '...' : '→'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWidget;
