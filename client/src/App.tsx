import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Automation from './pages/Automation';
import Simulator from './pages/Simulator';
import Audience from './pages/Audience';
import LiveChat from './pages/LiveChat';

const Dashboard = () => (
  <div className="p-8">
    <h2 className="text-3xl font-bold text-gray-800">Welcome to ChatCart</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-gray-500 font-medium">Total Subscribers</h3>
        <p className="text-3xl font-bold mt-2">1,234</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-gray-500 font-medium">Active Flows</h3>
        <p className="text-3xl font-bold mt-2">12</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-gray-500 font-medium">Messages Sent (24h)</h3>
        <p className="text-3xl font-bold mt-2">5,678</p>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-100 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/automation" element={<Automation />} />
            <Route path="/audience" element={<Audience />} />
            <Route path="/live-chat" element={<LiveChat />} />
            <Route path="/settings" element={<div className="p-8">Settings View (Coming Soon)</div>} />
            <Route path="/simulator" element={<Simulator />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
