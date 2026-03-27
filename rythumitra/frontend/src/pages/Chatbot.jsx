import api from '../api/axios';
import Card from '../components/Card';
import React, { useState, useEffect, useRef } from 'react';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Namaste! 🙏 I am RythuMitra Assistant. How can I help you today with your farming needs?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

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
      setMessages((prev) => [...prev, { role: 'bot', text: 'Sorry, I am having trouble connecting right now. 😔' }]);
    } finally {
      setLoading(false);
    }
  };

  const quickQuestions = [
    'What should I grow this season?',
    'Current market price of Cotton?',
    'How to apply for PM-KISAN?',
    'Treatment for leaf yellowing?',
    'దోస పంట యాజమాన్యం'
  ];

  return (
    <div className="chatbot-page">
      <div className="page-header">
        <h1>RythuMitra Assistant 💬</h1>
        <p>Ask farming questions in English or Telugu and get instant AI-powered advice.</p>
      </div>

      <div className="grid-2 gap-4">
        <div className="chatbot-window">
          <div className="chat-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-message ${msg.role === 'user' ? 'user' : 'bot'}`}>
                <div className="chat-bubble">
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="chat-message bot">
                <div className="chat-bubble flex items-center gap-2">
                  <div className="typing-indicator">
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-input-area" onSubmit={handleSend}>
            <input 
              type="text" 
              className="chat-input" 
              placeholder="Ask anything (e.g. Best rice seeds for Kharif?)"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? '...' : 'Send'}
            </button>
          </form>
        </div>

        <div className="quick-info">
          <Card>
            <h3 className="mb-3">Quick Suggestions</h3>
            <div className="flex flex-col gap-2">
              {quickQuestions.map((q, idx) => (
                <button 
                  key={idx} 
                  className="btn btn-secondary btn-sm text-left" 
                  onClick={() => setInput(q)}
                  style={{ justifyContent: 'flex-start' }}
                >
                  {q}
                </button>
              ))}
            </div>
          </Card>

          <Card className="mt-4" style={{ background: 'var(--primary-50)' }}>
            <h4 className="text-primary mb-2">Smart Assistant Features:</h4>
            <ul className="text-sm" style={{ paddingLeft: '1rem' }}>
              <li className="mb-2">Supports English & Telugu keywords.</li>
              <li className="mb-2">Answers about crops, soil, and weather.</li>
              <li className="mb-2">Guides on market prices and govt schemes.</li>
              <li>Provides quick diagnostic tips.</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
