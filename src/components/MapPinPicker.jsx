import L from "leaflet";
import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";
import { MapPin } from "lucide-react";
import { CAMPUS } from "../config/campus.js";
import "leaflet/dist/leaflet.css";

const pinIcon = L.divIcon({
  className: "echo-map-pin",
  html: "<span></span>",
  iconSize: [24, 30],
  iconAnchor: [12, 30],
});

const hasCoordinates = (value) => (
  Number.isFinite(value?.latitude) && Number.isFinite(value?.longitude)
);

function MapClickHandler({ onSelect }) {
  useMapEvents({
    click(event) {
      onSelect({ latitude: event.latlng.lat, longitude: event.latlng.lng });
    },
  });
  return null;
}

export default function MapPinPicker({ value, locationName = "", onChange, error = "", readOnly = false }) {
  const hasPin = hasCoordinates(value);
  const selectedName = locationName.trim() || value?.name || `${CAMPUS.shortName} campus pin`;
  const center = hasPin
    ? [value.latitude, value.longitude]
    : [CAMPUS.center.latitude, CAMPUS.center.longitude];

  const selectPin = (coordinates) => {
    if (!readOnly) onChange({ ...coordinates, name: selectedName });
  };

  const movePin = (event) => {
    const position = event.target.getLatLng();
    selectPin({ latitude: position.lat, longitude: position.lng });
  };

  return (
    <section className={`pin-picker ${readOnly ? "pin-picker-readonly" : ""}`}>
      <div className="pin-picker-heading">
        <div>
          <span className="eyebrow">{readOnly ? "SAVED REPORT LOCATION" : "LBRCE CAMPUS MAP"}</span>
          <p>
            {readOnly
              ? hasPin
                ? "This map is centered on the location saved with the report."
                : "This report has no saved map pin; the map opens at the LBRCE campus center."
              : `Map opens at ${CAMPUS.name}. Click to place a pin or drag it to refine the location.`}
          </p>
        </div>
        {hasPin && <MapPin size={17} aria-hidden="true" />}
      </div>

      <div className="map-picker-map">
        <MapContainer
          center={center}
          zoom={CAMPUS.initialZoom}
          minZoom={CAMPUS.minZoom}
          maxZoom={CAMPUS.maxZoom}
          scrollWheelZoom
          attributionControl
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={CAMPUS.maxZoom}
          />
          {!readOnly && <MapClickHandler onSelect={selectPin} />}
          {hasPin && (
            <Marker
              position={[value.latitude, value.longitude]}
              icon={pinIcon}
              draggable={!readOnly}
              eventHandlers={!readOnly ? { dragend: movePin } : undefined}
            />
          )}
        </MapContainer>
      </div>

      <div className="map-location-summary" aria-live="polite">
        {hasPin ? (
          <>
            <strong>{selectedName}</strong>
            <span>{value.latitude.toFixed(6)}, {value.longitude.toFixed(6)}</span>
          </>
        ) : (
          <span>{readOnly ? "No map pin was saved with this report." : `No pin selected. Choose the issue location at ${CAMPUS.shortName}.`}</span>
        )}
      </div>
      {error && <span className="pin-picker-error" role="alert">{error}</span>}
    </section>
  );
}
