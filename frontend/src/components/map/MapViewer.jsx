import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';
import 'leaflet/dist/leaflet.css';

const createIcon = (color) => {
  return new L.divIcon({
    className: 'custom-marker',
    html: `<div style="background-color: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 4px rgba(0,0,0,0.4);"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
};

const iconConfig = {
  OSINT: createIcon('#3b82f6'), // blue-500
  HUMINT: createIcon('#ef4444'), // red-500
  IMINT: createIcon('#10b981')  // green-500
};

const MapViewer = ({ markers, loading }) => {
  if (loading) return <div className="h-full w-full flex items-center justify-center text-gray-500">Loading map data...</div>;

  return (
    <MapContainer 
      center={[38.9072, -77.0369]} 
      zoom={3} 
      style={{ height: '100%', width: '100%', borderRadius: '0.75rem', zIndex: 0 }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
      />
      {markers.map((marker, index) => (
        <Marker 
          key={marker._id || index} 
          position={[marker.latitude, marker.longitude]}
          icon={iconConfig[marker.type] || iconConfig['OSINT']}
        >
          {/* Tooltip automatically triggers specifically on hover */}
          <Tooltip direction="top" offset={[0, -10]} opacity={0.95} className="!p-0 !border-0 !bg-transparent !shadow-none">
            <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden w-56 text-left">
              <div className="bg-slate-50 px-3 py-2 border-b border-gray-200">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-700">{marker.type}</span>
              </div>
              
              <div className="p-3 text-sm text-gray-600">
                <p className="mb-1 text-xs"><span className="font-semibold">Coordinates:</span> {marker.latitude.toFixed(4)}, {marker.longitude.toFixed(4)}</p>
                
                {/* Dynamically list any available metadata */}
                {marker.metadata && Object.keys(marker.metadata).length > 0 && (
                  <div className="mt-2 space-y-1">
                    {Object.entries(marker.metadata).map(([key, val]) => (
                      <p key={key} className="text-xs text-gray-500"><span className="font-medium capitalize">{key}:</span> {String(val)}</p>
                    ))}
                  </div>
                )}
                
                {/* Render uploaded image if present */}
                {marker.imageUrl && (
                  <div className="mt-3">
                    <img 
                      src={`http://localhost:5000${marker.imageUrl}`} 
                      alt="Intelligence Capture" 
                      className="w-full h-28 object-cover rounded shadow-inner" 
                    />
                  </div>
                )}
              </div>
            </div>
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapViewer;
