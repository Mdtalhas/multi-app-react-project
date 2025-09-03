import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet's default icon URLs for React environment
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function EarthquakeVisualizer() {
  const [earthquakes, setEarthquakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(
      'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson'
    )
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => {
        setEarthquakes(data.features);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load earthquake data.');
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: 'auto', padding: '0 1rem' }}>
      <h1 style={{ textAlign: 'center' }}>Earthquake Visualizer</h1>
      {loading && <p>Loading earthquake data...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && (
        <MapContainer
          center={[20, 0]}
          zoom={2}
          style={{
            height: '600px',
            width: '100%',
            borderRadius: 8,
            boxShadow: '0 2px 8px rgb(0 0 0 / 0.1)',
          }}
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {earthquakes.map((eq) => {
            const [lon, lat, depth] = eq.geometry.coordinates;
            const { mag, place, time } = eq.properties;
            const date = new Date(time);

            return (
              <Marker key={eq.id} position={[lat, lon]}>
                <Popup>
                  <div style={{ maxWidth: 250 }}>
                    <strong>{place}</strong>
                    <br />
                    Magnitude: {mag}
                    <br />
                    Depth: {depth} km
                    <br />
                    Time: {date.toLocaleString()}
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      )}
    </div>
  );
}
