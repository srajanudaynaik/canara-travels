
export interface ItineraryItem {
  day: number;
  activities: {
    time: string;
    description: string;
    location: string;
  }[];
  tips: string;
}

export interface TripPlan {
  destination: string;
  duration: string;
  style: string;
  itinerary: ItineraryItem[];
  summary: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface SearchResult {
  text: string;
  sources: GroundingSource[];
}
