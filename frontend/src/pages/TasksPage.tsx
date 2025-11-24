import { useMemo, useState } from "react";
import { Autocomplete, LoadScript, GoogleMap, Marker } from "@react-google-maps/api";
import type { RequestItem } from "../api";
import { fetchRequestsOnRoute } from "../api";

interface TasksPageProps {
  requests: RequestItem[];
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
  onSelectRequest: (req: RequestItem) => void;
}

export function TasksPage({ requests, loading, error, onRefresh, onSelectRequest, onBack }: TasksPageProps & { onBack?: () => void }) {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [filterApplied, setFilterApplied] = useState(false);
  const [routeIds, setRouteIds] = useState<Set<string> | null>(null);
  const [sourceAutocomplete, setSourceAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
  const [destAutocomplete, setDestAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
  const [sourceLatLng, setSourceLatLng] = useState<{ lat: number; lng: number } | null>(null);
  const [destLatLng, setDestLatLng] = useState<{ lat: number; lng: number } | null>(null);
  const [activeMarker, setActiveMarker] = useState<"source" | "dest">("source");

  const filteredRequests = useMemo(() => {
    if (!filterApplied || !routeIds) {
      return requests;
    }
    return requests.filter((r) => routeIds.has(r.id));
  }, [requests, filterApplied, routeIds]);

  const campusCenter = sourceLatLng || destLatLng || { lat: 12.9716, lng: 77.5946 };

  return (
    <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_BROWSER_KEY as string} libraries={["places"]}>
      <section className="py-12 w-full">
        <div className="w-full max-w-6xl mx-auto">
      <div className="flex items-center justify-between gap-3 mb-4">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 rounded-full px-3 h-8 text-xs font-medium text-secondary-text dark:text-gray-300 border border-gray-300/70 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined !text-[18px]">arrow_back</span>
            Back
          </button>
        )}
      </div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-charcoal dark:text-white">
          My Tasks &amp; Requests
        </h2>
        <button
          type="button"
          onClick={onRefresh}
          className="text-sm font-medium text-lavender hover:underline"
        >
          Refresh
        </button>
      </div>
      <div className="mb-6 rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/80 dark:bg-[#203444] p-4 flex flex-col gap-3">
        <p className="text-sm font-medium text-charcoal dark:text-gray-100">I'm going out</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-secondary-text dark:text-gray-400">From (source)</label>
            <Autocomplete
              onLoad={(ac) => setSourceAutocomplete(ac)}
              onPlaceChanged={() => {
                const place = sourceAutocomplete?.getPlace();
                const formatted = place?.formatted_address || place?.name || "";
                if (formatted) {
                  setSource(formatted);
                }
              }}
            >
              <input
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="Search a place..."
                className="mt-1 block w-full rounded-lg border border-gray-300/70 dark:border-gray-700 bg-transparent px-3 py-2 text-sm text-charcoal dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-lavender/80"
              />
            </Autocomplete>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-secondary-text dark:text-gray-400">To (destination)</label>
            <Autocomplete
              onLoad={(ac) => setDestAutocomplete(ac)}
              onPlaceChanged={() => {
                const place = destAutocomplete?.getPlace();
                const formatted = place?.formatted_address || place?.name || "";
                if (formatted) {
                  setDestination(formatted);
                }
              }}
            >
              <input
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Search a place..."
                className="mt-1 block w-full rounded-lg border border-gray-300/70 dark:border-gray-700 bg-transparent px-3 py-2 text-sm text-charcoal dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-lavender/80"
              />
            </Autocomplete>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 justify-between text-xs text-secondary-text dark:text-gray-400">
          <p>
            Pick your source and destination on the map. We'll match pickup locations that are roughly on your way.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveMarker("source")}
              className={`px-3 py-1 rounded-full border text-xs font-medium ${
                activeMarker === "source"
                  ? "border-lavender bg-lavender/10 text-lavender"
                  : "border-gray-300/70 dark:border-gray-700 text-secondary-text dark:text-gray-300"
              }`}
            >
              Set Source
            </button>
            <button
              type="button"
              onClick={() => setActiveMarker("dest")}
              className={`px-3 py-1 rounded-full border text-xs font-medium ${
                activeMarker === "dest"
                  ? "border-lavender bg-lavender/10 text-lavender"
                  : "border-gray-300/70 dark:border-gray-700 text-secondary-text dark:text-gray-300"
              }`}
            >
              Set Destination
            </button>
            {filterApplied && (
              <button
                type="button"
                onClick={() => {
                  setFilterApplied(false);
                  setRouteIds(null);
                }}
                className="px-3 py-1 rounded-full border border-gray-300/70 dark:border-gray-700 text-xs font-medium text-secondary-text dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                Clear filter
              </button>
            )}
            <button
              type="button"
              onClick={async () => {
                if (!sourceLatLng || !destLatLng) {
                  setFilterApplied(false);
                  setRouteIds(null);
                  return;
                }
                try {
                  const onRoute = await fetchRequestsOnRoute(
                    sourceLatLng.lat,
                    sourceLatLng.lng,
                    destLatLng.lat,
                    destLatLng.lng,
                  );
                  setRouteIds(new Set(onRoute.map((r) => r.id)));
                  setFilterApplied(true);
                } catch {
                  setFilterApplied(false);
                  setRouteIds(null);
                }
              }}
              className="px-4 py-1 rounded-full bg-lavender text-white text-xs font-semibold hover:bg-opacity-90"
            >
              Show tasks on my way
            </button>
          </div>
        </div>
        <div className="mt-4 w-full h-64 rounded-xl overflow-hidden border border-gray-200/80 dark:border-gray-800/80">
          <GoogleMap
            mapContainerClassName="w-full h-full"
            center={campusCenter}
            zoom={15}
            onClick={(e) => {
              if (!e.latLng) return;
              const pos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
              if (activeMarker === "source") {
                setSourceLatLng(pos);
              } else {
                setDestLatLng(pos);
              }
            }}
            options={{ streetViewControl: false, mapTypeControl: false }}
          >
            {sourceLatLng && (
              <Marker
                position={sourceLatLng}
                label="S"
                draggable
                onDragEnd={(e) => {
                  if (!e.latLng) return;
                  setSourceLatLng({ lat: e.latLng.lat(), lng: e.latLng.lng() });
                }}
              />
            )}
            {destLatLng && (
              <Marker
                position={destLatLng}
                label="D"
                draggable
                onDragEnd={(e) => {
                  if (!e.latLng) return;
                  setDestLatLng({ lat: e.latLng.lat(), lng: e.latLng.lng() });
                }}
              />
            )}
          </GoogleMap>
        </div>
      </div>

      {error && (
        <div className="text-sm text-red-500 bg-red-50 dark:bg-red-900/30 border border-red-200/60 dark:border-red-800/60 rounded-md px-3 py-2 mb-4">
          {error}
        </div>
      )}

      {loading && filteredRequests.length === 0 && (
        <div className="py-16 flex items-center justify-center">
          <p className="text-secondary-text dark:text-gray-400 text-sm">Loading requests...</p>
        </div>
      )}

      {!loading && filteredRequests.length === 0 && (
        <p className="text-secondary-text dark:text-gray-400 max-w-2xl mx-auto text-center">
          No requests yet. Post your first one from the Make Request tab 🤙
        </p>
      )}

      {!loading && filteredRequests.length > 0 && (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredRequests.map((req) => (
            <div
              key={req.id}
              onClick={() => onSelectRequest(req)}
              className="rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-[#203444] p-4 flex flex-col gap-2 cursor-pointer hover:border-lavender/80 hover:shadow-lg hover:shadow-lavender/10 transition"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-lavender/15 text-lavender capitalize">
                    {req.category}
                  </span>
                  <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 capitalize">
                    {req.urgency === "priority"
                      ? "🔥 Priority"
                      : req.urgency === "emergency"
                      ? "🚨 Emergency"
                      : "Normal"}
                  </span>
                </div>
                <span className="text-xs text-secondary-text dark:text-gray-400 capitalize">{req.status}</span>
              </div>

              <p className="text-sm text-charcoal dark:text-gray-100">{req.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-secondary-text dark:text-gray-400 mt-1">
                <div>
                  <span className="font-semibold">Pickup:</span> {req.pickup_location}
                </div>
                <div>
                  <span className="font-semibold">Drop:</span> {req.drop_location}
                </div>
              </div>

              {req.suggested_tip != null && (
                <div className="text-xs text-secondary-text dark:text-gray-400 mt-1">
                  <span className="font-semibold">Tip:</span> {req.suggested_tip}
                </div>
              )}

              <div className="text-[11px] text-secondary-text dark:text-gray-500 mt-1">
                {new Date(req.created_at).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}

        </div>
      </section>
    </LoadScript>
  );
}
