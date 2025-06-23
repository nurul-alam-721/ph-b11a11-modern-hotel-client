// components/AllHotelMap.jsx
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { use, useEffect, useState } from "react";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Utility to slightly offset coordinates to prevent overlapping
const addOffset = (lat, lon) => {
  const offset = () => (Math.random() - 0.5) * 0.01;
  return [lat + offset(), lon + offset()];
};

const HotelMap = ({ roomPromise }) => {
  const rooms = use(roomPromise);
  const [roomWithCoords, setRoomWithCoords] = useState([]);

  useEffect(() => {
    const fetchCoords = async () => {
      try {
        const geocodedRooms = await Promise.all(
          rooms.map(async (room) => {
            const res = await fetch(
              `https://modern-hotel-server-seven.vercel.app/api/geocode?location=${room.location}`
            );
            if (
              !res.ok ||
              !res.headers.get("content-type")?.includes("application/json")
            ) {
              throw new Error("Invalid response, expected JSON");
            }
            const geo = await res.json();
            if (geo[0]) {
              const [lat, lon] = addOffset(
                parseFloat(geo[0].lat),
                parseFloat(geo[0].lon)
              );
              return { ...room, position: [lat, lon] };
            }
            return null;
          })
        );
        setRoomWithCoords(geocodedRooms.filter(Boolean));
      } catch (error) {
        console.error("Geocoding error:", error);
      }
    };

    fetchCoords();
  }, [rooms]);

  return (
    <div>
      <h2 className="text-4xl my-16 font-extrabold text-center text-gray-800">
          Our Hotel <span className="text-blue-600">Locations</span>
        </h2>
      <div className="h-[500px] rounded-xl overflow-hidden shadow-xl z-0">
        <MapContainer
          center={[23.685, 90.3563]}
          zoom={7}
          scrollWheelZoom={false}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {roomWithCoords.map((room) => (
            <Marker key={room._id} position={room.position}>
              <Popup>
                <div className="text-black">
                  <strong>{room.name}</strong>
                  <br />
                  {room.location}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default HotelMap;
