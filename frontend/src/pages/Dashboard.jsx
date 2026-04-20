import React, { useState, useEffect, useMemo } from 'react';
import { BarChart3, Database, Layers, Filter } from 'lucide-react';
import MapViewer from '../components/map/MapViewer';
import axios from 'axios';

const Dashboard = () => {
  const [markers, setMarkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    OSINT: true,
    HUMINT: true,
    IMINT: true
  });

  useEffect(() => {
    const fetchMarkers = async () => {
      try {
        setError(null);
        // Using relative URL to hit the unified deployed router automatically
        const response = await axios.get('/api/get-markers');
        if (response.data && response.data.success) {
          setMarkers(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching markers:', error);
        setError("Failed to fetch intelligence data. Please ensure the Node.js backend is running correctly.");
      } finally {
        setLoading(false);
      }
    };

    fetchMarkers();
  }, []);

  const toggleFilter = (type) => {
    setFilters(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const filteredMarkers = useMemo(() => {
    return markers.filter(m => filters[m.type] !== false); // Ensure defaults or missing types don't break
  }, [markers, filters]);

  const activeSourcesCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Intelligence Fusion Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">Visualize and analyze geographical points from OSINT, HUMINT and IMINT.</p>
        </div>

        {/* Global Filters */}
        <div className="mt-4 sm:mt-0 flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
          <Filter className="w-4 h-4 text-gray-400 mr-2" />
          {Object.entries(filters).map(([type, isActive]) => (
            <button 
              key={type}
              onClick={() => toggleFilter(type)}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                isActive 
                  ? type === 'OSINT' ? 'bg-blue-100 text-blue-700' : type === 'HUMINT' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
      
      {/* Error and Loading States */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl shadow-sm text-sm" role="alert">
          <p className="font-semibold px-2">{error}</p>
        </div>
      )}
      
      {loading && !error && (
        <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-xl shadow-sm text-sm animate-pulse flex items-center" role="status">
          <p className="font-semibold px-2">Synchronizing with live intelligence layers...</p>
        </div>
      )}

      {/* Example Stats Row */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="bg-white overflow-hidden shadow-sm rounded-xl border border-gray-100 p-5">
          <div className="flex items-center gap-4">
            <div className="bg-blue-50 p-3 rounded-lg"><Database className="text-blue-600 w-6 h-6" /></div>
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">Total Markers</p>
              <p className="text-2xl font-semibold text-gray-900">{markers.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow-sm rounded-xl border border-gray-100 p-5">
          <div className="flex items-center gap-4">
            <div className="bg-green-50 p-3 rounded-lg"><Layers className="text-green-600 w-6 h-6" /></div>
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">Visible Markers</p>
              <p className="text-2xl font-semibold text-gray-900">{filteredMarkers.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-sm rounded-xl border border-gray-100 p-5">
          <div className="flex items-center gap-4">
            <div className="bg-purple-50 p-3 rounded-lg"><Filter className="text-purple-600 w-6 h-6" /></div>
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">Active Sources</p>
              <p className="text-2xl font-semibold text-gray-900">{activeSourcesCount} / 3</p>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Map Component */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 h-[500px] w-full isolate relative overflow-hidden transition-opacity duration-300">
        {!error && <MapViewer markers={filteredMarkers} loading={loading} />}
      </div>

    </div>
  );
};

export default Dashboard;
