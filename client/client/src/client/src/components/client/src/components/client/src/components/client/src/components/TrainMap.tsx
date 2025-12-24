import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import { type Station, type Train } from "@shared/schema";
import { StatusBadge } from "./StatusBadge";
import "leaflet/dist/leaflet.css";

// Fix Leaflet default icon path issues in React
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom train icon
const createTrainIcon = (status: string) => {
  const color = status === "DELAYED" ? "#ef4444" : status === "ON_TIME" ? "#10b981" : "#3b82f6";
  
  return L.divIcon({
    className: "custom-train-icon",
    html: `
      <div style="
        background-color: ${color};
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 2px solid white;
        box-shadow: 0 0 10px ${color};
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 19-2 3"/><path d="m18 22-2-3"/><path d="M8 15h0"/><path d="M16 15h0"/></svg>
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

interface TrainMapProps {
  stations: Station[];
  trains: Train[];
  selectedTrainId: number | null;
  onSelectTrain: (id: number) => void;
}

export function TrainMap({ stations, trains, selectedTrainId, onSelectTrain }: TrainMapProps) {
  // Center map on average coords of stations
  const centerLat = stations.reduce((acc, s) => acc + s.lat, 0) / (stations.length || 1);
  const centerLng = stations.reduce((acc, s) => acc + s.lng, 0) / (stations.length || 1);

  // If we have no stations, default to NYC
  const center: [number, number] = stations.length > 0 ? [centerLat, centerLng] : [40.7128, -74.0060];

  return (
    <div className="w-full h-full rounded-3xl overflow-hidden border border-border/50 shadow-2xl relative z-0">
      <MapContainer 
        center={center} 
        zoom={7} 
        style={{ height: "100%", width: "100%", background: "#0f172a" }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* Draw lines between stations to simulate tracks */}
        {stations.length > 1 && (
          <Polyline 
            positions={stations.map(s => [s.lat, s.lng])} 
            pathOptions={{ color: '#334155', weight: 2, dashArray: '5, 10' }} 
          />
        )}

        {/* Render Stations */}
        {stations.map((station) => (
          <Marker 
            key={station.id} 
            position={[station.lat, station.lng]}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-white text-base">{station.name}</h3>
                <p className="text-sm text-slate-400">{station.city} ({station.code})</p>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Render Trains */}
        {trains.map((train) => {
          // Find current location logic
          // If moving between stations, we'd interpolate. For this MVP, we snap to last known station 
          // or between current and next if available.
          
          let position: [number, number] | null = null;
          const currentStation = stations.find(s => s.id === train.currentStationId);
          const nextStation = stations.find(s => s.id === train.nextStationId);

          if (currentStation && nextStation) {
            // Simulate being "between" stations for visual flair
            position = [
              (currentStation.lat + nextStation.lat) / 2,
              (currentStation.lng + nextStation.lng) / 2
            ];
          } else if (currentStation) {
            position = [currentStation.lat, currentStation.lng];
          } else if (stations.length > 0) {
            // Fallback for demo if data is messy
            position = [stations[0].lat, stations[0].lng]; 
          }

          if (!position) return null;

          return (
            <Marker
              key={train.id}
              position={position}
              icon={createTrainIcon(train.status)}
              eventHandlers={{
                click: () => onSelectTrain(train.id),
              }}
              zIndexOffset={1000}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs text-slate-400">{train.trainNumber}</span>
                    <StatusBadge status={train.status} />
                  </div>
                  <h3 className="font-bold text-white mb-1">{train.name}</h3>
                  <div className="text-xs text-slate-300">
                    {train.speed} km/h • ETA: {train.estimatedArrival ? new Date(train.estimatedArrival).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'N/A'}
                  </div>
                  <button 
                    onClick={() => onSelectTrain(train.id)}
                    className="mt-3 w-full py-1.5 text-xs bg-primary/20 text-primary hover:bg-primary/30 rounded transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
