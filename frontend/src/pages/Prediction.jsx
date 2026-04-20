import React from 'react';
import { Activity } from 'lucide-react';

const Prediction = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Predictive Urban Growth Model</h1>
        <p className="mt-1 text-sm text-gray-500">Run ML inference on selected coordinates to predict future activity and sprawl.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row items-start gap-6">
          <div className="bg-indigo-50 p-4 rounded-xl mt-1">
            <Activity className="text-indigo-600 w-8 h-8" />
          </div>
          <div className="flex-1 w-full">
            <h3 className="text-lg font-semibold text-gray-900">Run New Inference</h3>
            <p className="text-gray-500 text-sm mt-1 mb-5">Input coordinates to query the Python microservice for heatmap growth predictions.</p>
            
            <form className="max-w-md space-y-5">
               <div className="grid grid-cols-2 gap-5">
                 <div>
                   <label className="block text-sm font-medium text-gray-700">Latitude</label>
                   <input type="number" step="any" placeholder="0.00" className="mt-1 block w-full rounded-lg border-gray-200 border px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500" />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-gray-700">Longitude</label>
                   <input type="number" step="any" placeholder="0.00" className="mt-1 block w-full rounded-lg border-gray-200 border px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500" />
                 </div>
               </div>
               <button type="button" className="w-full sm:w-auto inline-flex justify-center py-2.5 px-6 shadow-sm text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
                 Predict Growth
               </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prediction;
