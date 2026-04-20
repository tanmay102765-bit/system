import React, { useState } from 'react';
import { Activity, TrendingUp } from 'lucide-react';
import axios from 'axios';
import { MapContainer, TileLayer } from 'react-leaflet';
import HeatmapLayer from '../components/map/HeatmapLayer';
import 'leaflet/dist/leaflet.css';

// Synthetic heat-mapped coordinates
const mockHeatmapData = [
  [38.9072, -77.0369, 85],   // DC core
  [38.8977, -77.0365, 95],
  [38.9102, -77.0450, 45],
  [38.8893, -77.0502, 30],
  [38.9000, -77.0100, 75],
  [40.7128, -74.0060, 95],   // NY core
  [40.7200, -74.0100, 80],
  [40.7500, -73.9800, 60],
  [40.6500, -73.9500, 40]
];

const Prediction = () => {
  const [formData, setFormData] = useState({ price_growth: '', demand: '', infra_score: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePredict = async () => {
    try {
      setLoading(true);
      setError(null);
      setResult(null);
      // Calls unified node backend directly since frontend is served statically alongside logic
      const res = await axios.post('/api/predict', {
        price_growth: parseFloat(formData.price_growth) || 0,
        demand: parseFloat(formData.demand) || 0,
        infra_score: parseFloat(formData.infra_score) || 0
      });
      setResult(res.data.growth_score);
    } catch (error) {
      console.error("Inference Error", error);
      setError("Failed to reach ML service. Please verify the Python FastAPI microservice is running actively on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Predictive Urban Growth Model</h1>
        <p className="mt-1 text-sm text-gray-500">Run weighted linear inference on real estate factors to predict growth sprawl.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Inference Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-indigo-50 p-2.5 rounded-xl">
              <Activity className="text-indigo-600 w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Calculated Inference</h3>
              <p className="text-gray-500 text-sm">Input raw local metrics (0-100 scales).</p>
            </div>
          </div>
            
          <form className="space-y-5 flex-1">
             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
               <div>
                 <label className="block text-sm font-medium text-gray-700">Price Growth</label>
                 <input type="number" value={formData.price_growth} onChange={e => setFormData({...formData, price_growth: e.target.value})} placeholder="75" className="mt-1 block w-full rounded-lg border-gray-200 border px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700">Demand Base</label>
                 <input type="number" value={formData.demand} onChange={e => setFormData({...formData, demand: e.target.value})} placeholder="80" className="mt-1 block w-full rounded-lg border-gray-200 border px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700">Infra Score</label>
                 <input type="number" value={formData.infra_score} onChange={e => setFormData({...formData, infra_score: e.target.value})} placeholder="60" className="mt-1 block w-full rounded-lg border-gray-200 border px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500" />
               </div>
             </div>
             
             <div className="pt-2">
               <button onClick={handlePredict} disabled={loading} type="button" className={`w-full sm:w-auto inline-flex justify-center py-2.5 px-6 shadow-sm text-sm font-medium rounded-lg text-white transition-colors ${loading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'}`}>
                 {loading ? 'Analyzing Data...' : 'Predict Growth Target'}
               </button>
             </div>
             {error && (
               <div className="mt-4 bg-red-50 p-3 rounded-lg border border-red-100 text-sm text-red-600 font-medium animate-in fade-in">
                 {error}
               </div>
             )}
          </form>

          {/* Visual Result Card stays in the left column beneath the form */}
          {result !== null && (
            <div className="mt-6 w-full bg-slate-50 rounded-xl p-5 border border-indigo-100 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                  <h4 className="font-semibold text-gray-900">Growth Prediction</h4>
                </div>
                <span className="font-bold text-2xl text-indigo-600">{result}<span className="text-sm text-indigo-400">%</span></span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-3 mb-2 overflow-hidden shadow-inner">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ease-out ${
                    result > 75 ? 'bg-green-500' : result > 40 ? 'bg-yellow-500' : 'bg-red-500'
                  }`} 
                  style={{ width: `${result}%` }}
                ></div>
              </div>
              
              <p className="text-xs text-gray-500 text-right mt-2">
                Assessment Level: <span className="font-semibold text-gray-700">{result > 75 ? 'High Sprawl Risk' : result > 40 ? 'Moderate Growth' : 'Low Activity'}</span>
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Heatmap Visualization */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-2 overflow-hidden flex flex-col h-[500px] lg:h-auto z-0 isolate">
          <div className="flex-1 w-full rounded-lg overflow-hidden border border-gray-100 relative">
            <MapContainer 
              center={[38.9072, -77.0369]} 
              zoom={6} 
              style={{ height: '100%', width: '100%', zIndex: 0 }}
            >
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                attribution='&copy; <a href="https://carto.com/">CARTO</a>'
              />
              <HeatmapLayer points={mockHeatmapData} />
            </MapContainer>
            
            {/* Legend Overlay */}
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-sm border border-gray-100 text-xs z-[1000]">
              <p className="font-semibold text-gray-700 mb-2">Growth Intensity</p>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded shadow-sm bg-red-500"></div> <span>High (80-100)</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-4 h-4 rounded shadow-sm bg-yellow-400"></div> <span>Moderate (60-80)</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-4 h-4 rounded shadow-sm bg-cyan-400"></div> <span>Low (0-60)</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Prediction;
