import React, { useState, useEffect } from 'react';
import { Send, Image as ImageIcon } from 'lucide-react';
import api from '../hooks/useApi';

const LiveChat = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [selectedSub, setSelectedSub] = useState<any>(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    api.get('/subscribers/default-org').then(res => {
      setSubscribers(res.data);
      if (res.data.length > 0) setSelectedSub(res.data[0]);
    });
  }, []);

  useEffect(() => {
    if (selectedSub) {
      api.get(`/subscribers/messages/${selectedSub.id}`).then(res => setMessages(res.data));
    }
  }, [selectedSub]);

  const handleSend = async () => {
    if (!newMessage.trim() || !selectedSub) return;
    try {
      const res = await api.post(`/subscribers/messages/${selectedSub.id}`, { text: newMessage });
      setMessages([...messages, res.data] as any);
      setNewMessage('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="h-full flex">
      <div className="w-80 border-r bg-white flex flex-col">
        <div className="p-4 border-b">
          <input
            type="text"
            placeholder="Search conversations..."
            className="w-full bg-gray-100 border-none rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          {subscribers.map((sub: any) => (
            <div
              key={sub.id}
              onClick={() => setSelectedSub(sub)}
              className={`p-4 flex items-center space-x-3 cursor-pointer border-b hover:bg-gray-50 ${selectedSub?.id === sub.id ? 'bg-blue-50' : ''}`}
            >
              <div className="w-12 h-12 bg-gray-200 rounded-full flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="font-bold truncate">{sub.firstName} {sub.lastName}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-gray-50">
        <div className="p-4 bg-white border-b flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full" />
            <span className="font-bold">{selectedSub ? `${selectedSub.firstName} ${selectedSub.lastName}` : 'Select a conversation'}</span>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg: any) => (
            <div key={msg.id} className={`flex ${msg.direction === 'OUTBOUND' ? 'justify-end' : 'justify-start'}`}>
              <div className={`p-3 rounded-xl shadow-sm max-w-md ${msg.direction === 'OUTBOUND' ? 'bg-blue-600 text-white' : 'bg-white'}`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-white border-t">
          <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex items-end space-x-3">
            <button type="button" className="p-2 text-gray-400 hover:text-blue-600">
              <ImageIcon size={24} />
            </button>
            <div className="flex-1 relative">
              <input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="w-full bg-gray-100 border-none rounded-2xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button type="submit" className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700">
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LiveChat;
