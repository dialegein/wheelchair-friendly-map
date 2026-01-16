export enum AccessibilityLevel {
  EXCELLENT = '设施完善', // Fully accessible, accessible restrooms
  GOOD = '良好', // Accessible entrance, some internal limitations
  MODERATE = '适中', // Needs assistance
}

export interface Coordinates {
  x: number; // Percentage for mock map
  y: number; // Percentage for mock map
}

export interface Place {
  id: string;
  name: string;
  category: string;
  address: string;
  coordinates: Coordinates;
  image: string;
  accessibilityLevel: AccessibilityLevel;
  facilities: string[]; // e.g., "Ramp", "Elevator", "Accessible Restroom"
  description: string;
  rating: number;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  type: 'Recruiting' | 'Past';
  image: string;
  location: string;
}

export type ViewState = 
  | 'HOME' 
  | 'MAP' 
  | 'EXPLORE' 
  | 'ME' 
  | 'PLACE_DETAIL' 
  | 'FILTER_LIST' 
  | 'EVENT_DETAIL'
  | 'REPORT_FORM';