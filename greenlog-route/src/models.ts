
export type WasteType = 'plástico' | 'papel' | 'metal' | 'orgânico';

export interface Truck {
  id?: string;
  plate: string;
  driver: string;
  capacityKg: number;
  wasteTypes: WasteType[];
}

export interface CollectionPoint {
  id?: string;
  name: string;
  responsible: string;
  contact: string;
  address: string;
  wasteTypes: WasteType[];
}

export interface RouteInfo {
  id: string;
  name: string;
  startPoint: string;
  endPoint: string;
  path: string[];
  distance: number;
}

export interface Itinerary {
  id: string;
  date: string; // YYYY-MM-DD
  truckId: string;
  routeId: string;
}

// For Dijkstra
export interface Node {
  name: string;
  hasCollectionPoint: boolean;
}

export interface Edge {
  from: string;
  to: string;
  distance: number;
}

export interface Graph {
  nodes: Node[];
  edges: Edge[];
}
