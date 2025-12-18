// CameraMonitoring.jsx (Updated with YouTube Embed Videos - Simple Layout)
import React, { useState } from 'react';

const CameraMonitoring = () => {
  const [selectedCamera, setSelectedCamera] = useState(null);

  const cameras = [
    { id: 1, name: 'Waiting Room', youtubeId: 'XVkADAwOXnU', description: 'Relaxing aquarium view' },
    { id: 2, name: 'Emergency Room', youtubeId: 'BkBK5HYrADI', description: 'Busy ER waiting area ambience' },
    { id: 3, name: 'ICU Entrance', youtubeId: 'XVkADAwOXnU', description: 'Calm corridor view' },
    { id: 4, name: 'Pharmacy', youtubeId: 'XVkADAwOXnU', description: 'Interior calm view' },
    { id: 5, name: 'Parking Lot', youtubeId: '4qY2fMBWv1k', description: 'Outdoor parking view' },
    { id: 6, name: 'Main Entrance', youtubeId: 'XVkADAwOXnU', description: 'Lobby view' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Camera Monitoring Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {cameras.map(cam => (
          <button
            key={cam.id}
            onClick={() => setSelectedCamera(cam)}
            className={`p-6 rounded-xl border-2 transition-all ${
              selectedCamera?.id === cam.id 
                ? 'border-blue-500 bg-blue-50 shadow-lg' 
                : 'border-gray-300 hover:border-blue-300'
            }`}
          >
            <div className="text-4xl mb-3 text-center">📹</div>
            <h3 className="font-bold text-lg">{cam.name}</h3>
            <p className="text-sm text-gray-600 mt-2">{cam.description}</p>
          </button>
        ))}
      </div>

      {selectedCamera ? (
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 text-center">{selectedCamera.name} - Live View</h2>
          <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src={`https://www.youtube.com/embed/${selectedCamera.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${selectedCamera.youtubeId}&controls=1&modestbranding=1`}
              title={`${selectedCamera.name} Stream`}
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            ></iframe>
            
            <div className="absolute top-4 left-4 bg-green-600/80 px-4 py-2 rounded-full flex items-center gap-2">
              <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              <span className="font-bold">ONLINE</span>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Demo video stream - AI analysis would run on real camera feed
            </p>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-100 rounded-2xl">
          <div className="text-6xl mb-4">📹</div>
          <p className="text-xl text-gray-600">Click on a camera to view live stream</p>
        </div>
      )}
    </div>
  );
};

export default CameraMonitoring;