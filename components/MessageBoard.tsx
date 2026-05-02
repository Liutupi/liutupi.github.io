import React, { useState, useEffect } from 'react';
import { INITIAL_MESSAGES } from '../constants';
import { MessageNote } from '../types';
import { Plus, X } from 'lucide-react';

export const MessageBoard: React.FC = () => {
  const [messages, setMessages] = useState<MessageNote[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [newAuthor, setNewAuthor] = useState('');

  useEffect(() => {
    // Simulate loading from local storage or DB
    const stored = localStorage.getItem('tupi_messages');
    if (stored) {
      setMessages(JSON.parse(stored));
    } else {
      setMessages(INITIAL_MESSAGES);
    }
  }, []);

  const handleAddMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !newAuthor.trim()) return;

    const colors = ['bg-yellow-300', 'bg-blue-300', 'bg-green-300', 'bg-pink-300', 'bg-purple-300'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const randomRot = Math.random() * 6 - 3; // -3 to 3 degrees

    const note: MessageNote = {
      id: Date.now().toString(),
      author: newAuthor,
      content: newMessage,
      date: new Date().toLocaleDateString(),
      color: randomColor,
      rotation: randomRot
    };

    const updated = [note, ...messages];
    setMessages(updated);
    localStorage.setItem('tupi_messages', JSON.stringify(updated));
    setNewMessage('');
    setNewAuthor('');
    setIsAdding(false);
  };

  return (
    <section id="message-board" className="py-20 relative bg-neutral-900">
      {/* Felt Texture Overlay */}
      <div className="absolute inset-0 bg-felt-pattern opacity-30 pointer-events-none"></div>
      
      {/* Wooden Frame Border Effect */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-[#3e2723] shadow-lg z-20"></div>
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-[#3e2723] shadow-lg z-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-bold text-white drop-shadow-md">
            访客 <span className="text-yellow-500 font-handwriting">留言墙</span>
          </h2>
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center space-x-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-2 px-4 rounded-full shadow-lg transition-transform hover:scale-105"
          >
            <Plus size={20} />
            <span>留个言</span>
          </button>
        </div>

        {/* Notes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-4">
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className={`relative p-6 shadow-xl ${msg.color} text-gray-900 font-sans min-h-[200px] flex flex-col justify-between transition-transform hover:z-10 hover:scale-110 duration-300`}
              style={{ 
                transform: `rotate(${msg.rotation}deg)`,
                boxShadow: '4px 4px 15px rgba(0,0,0,0.3)'
              }}
            >
              {/* Pin */}
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-red-600 shadow-sm border border-red-800"></div>
              
              <p className="font-handwriting text-lg leading-relaxed mb-4 whitespace-pre-wrap">{msg.content}</p>
              
              <div className="text-right border-t border-black/10 pt-2">
                <p className="font-bold text-sm">{msg.author}</p>
                <p className="text-xs opacity-60">{msg.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for adding message */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md relative animate-bounce-in shadow-2xl">
            <button onClick={() => setIsAdding(false)} className="absolute top-4 right-4 text-gray-500 hover:text-black">
              <X size={24} />
            </button>
            <h3 className="text-xl font-bold text-gray-900 mb-4">写下你的留言</h3>
            <form onSubmit={handleAddMessage} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">你的名字</label>
                <input 
                  type="text" 
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">留言内容</label>
                <textarea 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md h-32 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900"
                  required
                />
              </div>
              <button 
                type="submit" 
                className="w-full py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-md transition-colors"
              >
                钉上去！
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};