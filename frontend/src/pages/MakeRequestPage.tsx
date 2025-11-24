import { type FormEvent, useState } from "react";
import { LoadScript, GoogleMap, Marker } from "@react-google-maps/api";
import type { MakeRequestFormState } from "../types";

interface MakeRequestPageProps {
  form: MakeRequestFormState;
  loading: boolean;
  error: string | null;
  setForm: React.Dispatch<React.SetStateAction<MakeRequestFormState>>;
  onSubmit: (e: FormEvent) => void;
}

export function MakeRequestPage({ form, loading, error, setForm, onSubmit, onBack }: MakeRequestPageProps & { onBack?: () => void }) {
  const [activeMarker, setActiveMarker] = useState<"pickup" | "drop">("pickup");

  const activeCenter =
    form.pickup_lat && form.pickup_lng
      ? { lat: form.pickup_lat, lng: form.pickup_lng }
      : form.drop_lat && form.drop_lng
      ? { lat: form.drop_lat, lng: form.drop_lng }
      : { lat: 12.9716, lng: 77.5946 };

  return (
    <section className="py-12 w-full">
      <div className="w-full max-w-6xl mx-auto flex flex-col">
        <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-charcoal dark:text-white text-left mb-8">
          Make a Request
        </h2>
        <form
          onSubmit={onSubmit}
          className="w-full bg-white/80 dark:bg-[#203444] rounded-xl border border-gray-200/80 dark:border-gray-800/80 p-6 md:p-8 flex flex-col gap-4"
        >
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="self-start mb-2 inline-flex items-center gap-1 rounded-full px-3 h-8 text-xs font-medium text-secondary-text dark:text-gray-300 border border-gray-300/70 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <span className="material-symbols-outlined !text-[18px]">arrow_back</span>
              Back
            </button>
          )}
          {error && (
            <div className="text-sm text-red-500 bg-red-50 dark:bg-red-900/30 border border-red-200/60 dark:border-red-800/60 rounded-md px-3 py-2">
              {error}
            </div>
          )}
          <div className="flex flex-col gap-1 text-left">
            <label className="text-sm font-medium text-charcoal dark:text-gray-100">What do you need?</label>
            <textarea
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-1 block w-full rounded-lg border border-gray-300/70 dark:border-gray-700 bg-transparent px-3 py-2 text-sm text-charcoal dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-lavender/80"
              rows={3}
              placeholder="Ex: Need someone to pick up notes from the library 📚"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-charcoal dark:text-gray-100">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="mt-1 block w-full rounded-lg border border-gray-300/70 dark:border-gray-700 bg-transparent px-3 py-2 text-sm text-charcoal dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-lavender/80"
              >
                <option value="essentials">Essentials</option>
                <option value="food">Food</option>
                <option value="stationery">Stationery</option>
                <option value="rides">Rides</option>
                <option value="emergency">Emergency</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-charcoal dark:text-gray-100">Urgency</label>
              <select
                value={form.urgency}
                onChange={(e) => setForm({ ...form, urgency: e.target.value })}
                className="mt-1 block w-full rounded-lg border border-gray-300/70 dark:border-gray-700 bg-transparent px-3 py-2 text-sm text-charcoal dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-lavender/80"
              >
                <option value="normal">Normal</option>
                <option value="priority">🔥 Priority</option>
                <option value="emergency">🚨 Emergency</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-secondary-text dark:text-gray-400">
              <p>Optionally, pick your pickup and drop on the map so helpers see more accurate pins.</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveMarker("pickup")}
                  className={`px-3 py-1 rounded-full border text-xs font-medium ${
                    activeMarker === "pickup"
                      ? "border-lavender bg-lavender/10 text-lavender"
                      : "border-gray-300/70 dark:border-gray-700 text-secondary-text dark:text-gray-300"
                  }`}
                >
                  Set Pickup
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMarker("drop")}
                  className={`px-3 py-1 rounded-full border text-xs font-medium ${
                    activeMarker === "drop"
                      ? "border-lavender bg-lavender/10 text-lavender"
                      : "border-gray-300/70 dark:border-gray-700 text-secondary-text dark:text-gray-300"
                  }`}
                >
                  Set Drop
                </button>
              </div>
            </div>
            <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_BROWSER_KEY as string}>
              <div className="mt-1 w-full h-64 rounded-xl overflow-hidden border border-gray-200/80 dark:border-gray-800/80">
                <GoogleMap
                  mapContainerClassName="w-full h-full"
                  center={activeCenter}
                  zoom={15}
                  onClick={(e) => {
                    if (!e.latLng) return;
                    const pos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
                    if (activeMarker === "pickup") {
                      setForm((prev) => ({ ...prev, pickup_lat: pos.lat, pickup_lng: pos.lng }));
                    } else {
                      setForm((prev) => ({ ...prev, drop_lat: pos.lat, drop_lng: pos.lng }));
                    }
                  }}
                  options={{ streetViewControl: false, mapTypeControl: false }}
                >
                  {form.pickup_lat && form.pickup_lng && (
                    <Marker
                      position={{ lat: form.pickup_lat, lng: form.pickup_lng }}
                      label="P"
                      draggable={true}
                      onDragEnd={(e) => {
                        if (!e.latLng) return;
                        setForm({
                          ...form,
                          pickup_lat: e.latLng.lat(),
                          pickup_lng: e.latLng.lng(),
                        });
                      }}
                    />
                  )}
                  {form.drop_lat && form.drop_lng && (
                    <Marker
                      position={{ lat: form.drop_lat, lng: form.drop_lng }}
                      label="D"
                      draggable={true}
                      onDragEnd={(e) => {
                        if (!e.latLng) return;
                        setForm({
                          ...form,
                          drop_lat: e.latLng.lat(),
                          drop_lng: e.latLng.lng(),
                        });
                      }}
                    />
                  )}
                </GoogleMap>
              </div>
            </LoadScript>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-charcoal dark:text-gray-100">Pickup location</label>
              <input
                required
                type="text"
                value={form.pickup_location}
                onChange={(e) => setForm({ ...form, pickup_location: e.target.value })}
                onBlur={() => {
                  const address = form.pickup_location.trim();
                  if (!address) return;
                  const anyWindow = window as any;
                  const maps = anyWindow.google?.maps;
                  if (!maps?.Geocoder) return;
                  const geocoder = new maps.Geocoder();
                  geocoder.geocode({ address }, (results: any, status: string) => {
                    if (status === "OK" && results && results[0]?.geometry?.location) {
                      const loc = results[0].geometry.location;
                      setForm((prev) => ({
                        ...prev,
                        pickup_lat: loc.lat(),
                        pickup_lng: loc.lng(),
                      }));
                    }
                  });
                }}
                className="mt-1 block w-full rounded-lg border border-gray-300/70 dark:border-gray-700 bg-transparent px-3 py-2 text-sm text-charcoal dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-lavender/80"
                placeholder="Ex: Main library, Ground floor"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-charcoal dark:text-gray-100">Drop location</label>
              <input
                required
                type="text"
                value={form.drop_location}
                onChange={(e) => setForm({ ...form, drop_location: e.target.value })}
                onBlur={() => {
                  const address = form.drop_location.trim();
                  if (!address) return;
                  const anyWindow = window as any;
                  const maps = anyWindow.google?.maps;
                  if (!maps?.Geocoder) return;
                  const geocoder = new maps.Geocoder();
                  geocoder.geocode({ address }, (results: any, status: string) => {
                    if (status === "OK" && results && results[0]?.geometry?.location) {
                      const loc = results[0].geometry.location;
                      setForm((prev) => ({
                        ...prev,
                        drop_lat: loc.lat(),
                        drop_lng: loc.lng(),
                      }));
                    }
                  });
                }}
                className="mt-1 block w-full rounded-lg border border-gray-300/70 dark:border-gray-700 bg-transparent px-3 py-2 text-sm text-charcoal dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-lavender/80"
                placeholder="Ex: Hostel A, Room 204"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1 text-left">
            <label className="text-sm font-medium text-charcoal dark:text-gray-100">Suggested tip (optional)</label>
            <input
              type="number"
              min={0}
              value={form.suggested_tip}
              onChange={(e) => setForm({ ...form, suggested_tip: e.target.value })}
              className="mt-1 block w-full rounded-lg border border-gray-300/70 dark:border-gray-700 bg-transparent px-3 py-2 text-sm text-charcoal dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-lavender/80"
              placeholder="Ex: 50"
            />
            <p className="text-xs text-secondary-text dark:text-gray-400">
              We’ll later add an AI tip suggestion engine here for fair ranges 💸
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-4 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-11 px-6 bg-lavender text-white text-sm font-bold leading-normal tracking-wide shadow-lg shadow-lavender/30 hover:scale-105 transition-transform disabled:opacity-60 disabled:hover:scale-100"
          >
            {loading ? "Posting..." : "Post Request"}
          </button>
        </form>
      </div>
    </section>
  );
}
