export type TabKey = "home" | "make" | "tasks" | "profile" | "map";

export interface MakeRequestFormState {
  description: string;
  category: string;
  urgency: string;
  pickup_location: string;
  drop_location: string;
  suggested_tip: string;
  pickup_lat: number | null;
  pickup_lng: number | null;
  drop_lat: number | null;
  drop_lng: number | null;
}
