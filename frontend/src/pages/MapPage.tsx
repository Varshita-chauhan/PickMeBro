import type { RequestItem } from "../api";
import { acceptRequest, completeRequest } from "../api";

interface MapPageProps {
  request: RequestItem | null;
  helperEmail: string | null;
  onStatusChange?: () => void;
}

export function MapPage({ request, helperEmail, onStatusChange, onBack }: MapPageProps & { onBack?: () => void }) {
  if (!request) {
    return (
      <section className="py-12 w-full max-w-6xl mx-auto text-center">
        <h2 className="font-heading text-2xl font-bold text-charcoal dark:text-white mb-2">No request selected</h2>
        <p className="text-secondary-text dark:text-gray-400 text-sm">
          Go back to <span className="font-semibold">My Tasks</span> and choose a request to view it on the map.
        </p>
      </section>
    );
  }

  const pickupQuery = encodeURIComponent(request.pickup_location || "");
  const dropQuery = encodeURIComponent(request.drop_location || "");

  const pickupUrl = pickupQuery
    ? `https://www.google.com/maps/search/?api=1&query=${pickupQuery}`
    : undefined;
  const dropUrl = dropQuery ? `https://www.google.com/maps/search/?api=1&query=${dropQuery}` : undefined;

  const canAccept = request.status === "pending";
  const canComplete = request.status === "accepted";

  async function handleAccept() {
    if (!helperEmail) return;
    await acceptRequest(request.id, helperEmail);
    onStatusChange?.();
  }

  async function handleComplete() {
    if (!helperEmail) return;
    await completeRequest(request.id, helperEmail);
    onStatusChange?.();
  }

  return (
    <section className="py-12 w-full max-w-6xl mx-auto flex flex-col gap-6">
      <div className="flex flex-col gap-2">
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
        <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-charcoal dark:text-white">
          Request map view
        </h2>
        <p className="text-secondary-text dark:text-gray-400 text-sm">
          You are viewing the locations for this request from <span className="font-semibold">My Tasks</span>.
        </p>
      </div>

      <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/80 dark:bg-[#203444] p-5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-lavender/15 text-lavender capitalize">
              {request.category}
            </span>
            <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 capitalize">
              {request.urgency === "priority" ? "🔥 Priority" : request.urgency === "emergency" ? "🚨 Emergency" : "Normal"}
            </span>
          </div>
          <span className="text-xs text-secondary-text dark:text-gray-400 capitalize">{request.status}</span>
        </div>
        <p className="text-sm text-charcoal dark:text-gray-100">{request.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/80 dark:bg-[#203444] p-5 flex flex-col gap-3">
          <h3 className="text-sm font-semibold text-secondary-text dark:text-gray-400 uppercase tracking-wide">Pickup</h3>
          <p className="text-sm text-charcoal dark:text-gray-100">{request.pickup_location || "Not specified"}</p>
          {pickupUrl && (
            <a
              href={pickupUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-lavender hover:underline"
            >
              <span className="material-symbols-outlined !text-[18px]">map</span>
              Open in Google Maps
            </a>
          )}
        </div>
        <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/80 dark:bg-[#203444] p-5 flex flex-col gap-3">
          <h3 className="text-sm font-semibold text-secondary-text dark:text-gray-400 uppercase tracking-wide">Drop</h3>
          <p className="text-sm text-charcoal dark:text-gray-100">{request.drop_location || "Not specified"}</p>
          {dropUrl && (
            <a
              href={dropUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-lavender hover:underline"
            >
              <span className="material-symbols-outlined !text-[18px]">pin_drop</span>
              Open in Google Maps
            </a>
          )}
        </div>
      </div>

      {helperEmail && (
        <div className="flex flex-wrap gap-3 mt-2">
          {canAccept && (
            <button
              type="button"
              onClick={handleAccept}
              className="inline-flex items-center gap-1 rounded-full bg-teal text-white text-sm font-semibold px-4 py-2 shadow-md shadow-teal/30 hover:scale-105 transition-transform"
            >
              <span className="material-symbols-outlined !text-[18px]">thumb_up</span>
              Accept request (+10 XP)
            </button>
          )}
          {canComplete && (
            <button
              type="button"
              onClick={handleComplete}
              className="inline-flex items-center gap-1 rounded-full bg-lavender text-white text-sm font-semibold px-4 py-2 shadow-md shadow-lavender/30 hover:scale-105 transition-transform"
            >
              <span className="material-symbols-outlined !text-[18px]">check_circle</span>
              Mark done (+10 XP)
            </button>
          )}
        </div>
      )}
    </section>
  );
}
