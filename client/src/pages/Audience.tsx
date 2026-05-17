import React, { useEffect, useState } from 'react';
import { User, Tag as TagIcon, Filter } from 'lucide-react';
import api from '../hooks/useApi';

const Audience = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/subscribers/default-org')
      .then(res => setSubscribers(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Audience</h2>
        <button className="flex items-center space-x-2 bg-white border px-4 py-2 rounded-lg hover:bg-gray-50">
          <Filter size={18} />
          <span>Filters</span>
        </button>
      </div>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 font-medium text-gray-600">Subscriber</th>
              <th className="px-6 py-4 font-medium text-gray-600">Platform</th>
              <th className="px-6 py-4 font-medium text-gray-600">Tags</th>
              <th className="px-6 py-4 font-medium text-gray-600">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr><td colSpan={4} className="p-6 text-center text-gray-500">Loading...</td></tr>
            ) : subscribers.length === 0 ? (
               <tr><td colSpan={4} className="p-6 text-center text-gray-500">No subscribers found. Use the Simulator to add some!</td></tr>
            ) : subscribers.map((sub: any) => (
              <tr key={sub.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                    {sub.firstName?.[0] || 'U'}
                  </div>
                  <span className="font-medium">{sub.firstName} {sub.lastName}</span>
                </td>
                <td className="px-6 py-4 text-gray-600">Facebook</td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-2">
                    {sub.tags?.map((tag: any) => (
                      <span key={tag.id} className="flex items-center space-x-1 bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                        <TagIcon size={12} />
                        <span>{tag.name}</span>
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 text-blue-600 hover:underline cursor-pointer">View</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Audience;
