import React, { useState } from 'react';
import api from '../hooks/useApi';

const Simulator = () => {
  const [platformId, setPlatformId] = useState('user123');
  const [text, setText] = useState('Hello!');

  const handleSimulate = async () => {
    try {
      await api.post('/simulator/incoming', {
        orgId: 'default-org',
        platformId,
        text
      });
      alert('Message simulated!');
    } catch (err) {
      console.error(err);
      alert('Simulation failed');
    }
  };

  return (
    <div className="p-8 max-w-md">
      <h2 className="text-2xl font-bold mb-6">Webhook Simulator</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Platform User ID</label>
          <input
            value={platformId}
            onChange={e => setPlatformId(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Message Text</label>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
        </div>
        <button
          onClick={handleSimulate}
          className="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-bold"
        >
          Simulate Incoming Message
        </button>
      </div>
    </div>
  );
};

export default Simulator;
