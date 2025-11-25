
import { Injectable, signal } from '@angular/core';
import { Truck, CollectionPoint, RouteInfo, Itinerary, Graph, WasteType } from '../models';

const MOCK_GRAPH: Graph = {
  nodes: [
    { name: 'Centro', hasCollectionPoint: true },
    { name: 'Setor das Palmeiras', hasCollectionPoint: true },
    { name: 'Vila Nova', hasCollectionPoint: true },
    { name: 'Jardim América', hasCollectionPoint: true },
    { name: 'Residencial Esperança', hasCollectionPoint: true },
    { name: 'Ecoparque Sul', hasCollectionPoint: true },
    { name: 'Setor Industrial Norte', hasCollectionPoint: true },
    { name: 'Bela Vista', hasCollectionPoint: true },
    { name: 'Nova Alvorada', hasCollectionPoint: false },
    { name: 'Setor Oeste', hasCollectionPoint: true },
    { name: 'Vale do Cerrado', hasCollectionPoint: false },
    { name: 'Colina Azul', hasCollectionPoint: true },
    { name: 'Lago Azul', hasCollectionPoint: true },
    { name: 'Setor Central II', hasCollectionPoint: false },
    { name: 'Distrito Industrial', hasCollectionPoint: true },
    { name: 'Alto da Serra', hasCollectionPoint: true },
    { name: 'Morada do Sol', hasCollectionPoint: true },
    { name: 'Setor Leste', hasCollectionPoint: true },
    { name: 'Recanto Verde', hasCollectionPoint: true },
    { name: 'Residencial Florença', hasCollectionPoint: true }
  ],
  edges: [
    { from: 'Setor das Palmeiras', to: 'Vila Nova', distance: 6.4 },
    { from: 'Vila Nova', to: 'Jardim América', distance: 7.0 },
    { from: 'Vila Nova', to: 'Residencial Esperança', distance: 12.8 },
    { from: 'Vila Nova', to: 'Vale do Cerrado', distance: 7.7 },
    { from: 'Jardim América', to: 'Lago Azul', distance: 13.4 },
    { from: 'Jardim América', to: 'Colina Azul', distance: 4.0 },
    { from: 'Residencial Esperança', to: 'Ecoparque Sul', distance: 16.6 },
    { from: 'Ecoparque Sul', to: 'Setor Industrial Norte', distance: 7.9 },
    { from: 'Setor Industrial Norte', to: 'Bela Vista', distance: 18.9 },
    { from: 'Setor Industrial Norte', to: 'Nova Alvorada', distance: 4.6 },
    { from: 'Bela Vista', to: 'Centro', distance: 12.2 },
    { from: 'Nova Alvorada', to: 'Setor Oeste', distance: 15.7 },
    { from: 'Nova Alvorada', to: 'Vale do Cerrado', distance: 3.8 },
    { from: 'Setor Oeste', to: 'Centro', distance: 18.3 },
    { from: 'Vale do Cerrado', to: 'Colina Azul', distance: 2.8 },
    { from: 'Vale do Cerrado', to: 'Centro', distance: 6.5 },
    { from: 'Colina Azul', to: 'Lago Azul', distance: 7.8 },
    { from: 'Colina Azul', to: 'Setor Central II', distance: 12.8 },
    { from: 'Colina Azul', to: 'Distrito Industrial', distance: 6.2 },
    { from: 'Lago Azul', to: 'Setor Central II', distance: 18.4 },
    { from: 'Setor Central II', to: 'Alto da Serra', distance: 14.5 },
    { from: 'Distrito Industrial', to: 'Alto da Serra', distance: 1.0 },
    { from: 'Distrito Industrial', to: 'Centro', distance: 12.7 },
    { from: 'Alto da Serra', to: 'Recanto Verde', distance: 13.2 },
    { from: 'Centro', to: 'Morada do Sol', distance: 9.0 },
    { from: 'Centro', to: 'Setor Leste', distance: 1.7 },
    { from: 'Morada do Sol', to: 'Setor Leste', distance: 5.1 },
    { from: 'Morada do Sol', to: 'Residencial Florença', distance: 9.0 },
    { from: 'Setor Leste', to: 'Recanto Verde', distance: 18.7 },
    { from: 'Setor Leste', to: 'Residencial Florença', distance: 14.3 },
    { from: 'Recanto Verde', to: 'Residencial Florença', distance: 19.3 },
  ]
};

const INITIAL_TRUCKS: Truck[] = [
    { id: 't1', plate: 'TRK-001', driver: 'João Silva', capacityKg: 5000, wasteTypes: ['plástico', 'papel'] },
    { id: 't2', plate: 'TRK-002', driver: 'Maria Oliveira', capacityKg: 7000, wasteTypes: ['metal', 'orgânico'] },
    { id: 't3', plate: 'TRK-003', driver: 'Carlos Pereira', capacityKg: 6000, wasteTypes: ['plástico', 'papel', 'metal'] },
    { id: 't4', plate: 'TRK-004', driver: 'Ana Costa', capacityKg: 5500, wasteTypes: ['orgânico'] },
    { id: 't5', plate: 'TRK-005', driver: 'Pedro Martins', capacityKg: 8000, wasteTypes: ['plástico', 'metal'] },
];

const INITIAL_POINTS: CollectionPoint[] = MOCK_GRAPH.nodes
  .filter(node => node.hasCollectionPoint)
  .map((node, index) => ({
    id: `p${index + 1}`,
    name: `Ponto ${node.name}`,
    responsible: `Responsável ${index + 1}`,
    contact: `(62) 9999-00${index < 10 ? '0' : ''}${index + 1}`,
    address: `Rua Principal, ${index + 1}0, ${node.name}`,
    wasteTypes: [['plástico', 'papel'], ['metal'], ['orgânico'], ['plástico', 'metal']][index % 4] as WasteType[]
  }));

const INITIAL_ROUTES: RouteInfo[] = [
    { id: 'r1', name: 'Rota Norte Curta', startPoint: 'Centro', endPoint: 'Jardim América', path: ['Centro', 'Vale do Cerrado', 'Colina Azul', 'Jardim América'], distance: 13.3 },
    { id: 'r2', name: 'Rota Leste', startPoint: 'Centro', endPoint: 'Recanto Verde', path: ['Centro', 'Setor Leste', 'Recanto Verde'], distance: 20.4 },
    { id: 'r3', name: 'Rota Sudoeste', startPoint: 'Centro', endPoint: 'Bela Vista', path: ['Centro', 'Bela Vista'], distance: 12.2 },
    { id: 'r4', name: 'Rota Industrial', startPoint: 'Centro', endPoint: 'Distrito Industrial', path: ['Centro', 'Distrito Industrial'], distance: 12.7 }
];

// Function to get dates for the current month
const getItinerariesForThisMonth = (): Itinerary[] => {
    const itineraries: Itinerary[] = [];
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    let day = 2;
    for (let i = 0; i < 15; i++) {
        if (day > 28) day = 2; // reset day
        const date = new Date(year, month, day);
        if (date.getDay() !== 0 && date.getDay() !== 6) { // Skip weekends
            itineraries.push({
                id: `i${i + 1}`,
                date: date.toISOString().split('T')[0],
                truckId: INITIAL_TRUCKS[i % INITIAL_TRUCKS.length].id!,
                routeId: INITIAL_ROUTES[i % INITIAL_ROUTES.length].id
            });
        }
        day += 2;
    }
    return itineraries;
};


@Injectable({
  providedIn: 'root'
})
export class DataService {
  private trucksDb = signal<Truck[]>(INITIAL_TRUCKS);
  private pointsDb = signal<CollectionPoint[]>(INITIAL_POINTS);
  private routesDb = signal<RouteInfo[]>(INITIAL_ROUTES);
  private itinerariesDb = signal<Itinerary[]>(getItinerariesForThisMonth());
  private graphDb = signal<Graph>(MOCK_GRAPH);

  // Public Signals
  trucks = this.trucksDb.asReadonly();
  collectionPoints = this.pointsDb.asReadonly();
  routes = this.routesDb.asReadonly();
  itineraries = this.itinerariesDb.asReadonly();
  graph = this.graphDb.asReadonly();

  // CRUD Methods
  addTruck(truck: Omit<Truck, 'id'>) {
    this.trucksDb.update(trucks => [...trucks, { ...truck, id: `t${Date.now()}` }]);
  }

  updateTruck(updatedTruck: Truck) {
    this.trucksDb.update(trucks => trucks.map(t => t.id === updatedTruck.id ? updatedTruck : t));
  }

  deleteTruck(id: string) {
    this.trucksDb.update(trucks => trucks.filter(t => t.id !== id));
  }

  addCollectionPoint(point: Omit<CollectionPoint, 'id'>) {
    this.pointsDb.update(points => [...points, { ...point, id: `p${Date.now()}` }]);
  }

  updateCollectionPoint(updatedPoint: CollectionPoint) {
    this.pointsDb.update(points => points.map(p => p.id === updatedPoint.id ? updatedPoint : p));
  }

  deleteCollectionPoint(id: string) {
    this.pointsDb.update(points => points.filter(p => p.id !== id));
  }

  addRoute(route: Omit<RouteInfo, 'id'>) {
    const newRoute = { ...route, id: `r${Date.now()}` };
    this.routesDb.update(routes => [...routes, newRoute]);
    return newRoute;
  }
  
  addItinerary(itinerary: Omit<Itinerary, 'id'>): boolean {
    const existing = this.itinerariesDb().find(i => i.date === itinerary.date && i.truckId === itinerary.truckId);
    if (existing) {
      return false; // Prevents double booking
    }
    this.itinerariesDb.update(itineraries => [...itineraries, { ...itinerary, id: `i${Date.now()}` }]);
    return true;
  }

  removeItinerary(id: string) {
    this.itinerariesDb.update(itineraries => itineraries.filter(i => i.id !== id));
  }

  // Dijkstra's Algorithm
  findShortestPath(startNode: string, endNode: string): { path: string[], distance: number } | null {
    const graph = this.graph();
    const distances: { [key: string]: number } = {};
    const previous: { [key: string]: string | null } = {};
    const pq: Set<string> = new Set();

    graph.nodes.forEach(node => {
      distances[node.name] = Infinity;
      previous[node.name] = null;
      pq.add(node.name);
    });

    distances[startNode] = 0;

    const adj: { [key: string]: { node: string, weight: number }[] } = {};
    graph.nodes.forEach(node => adj[node.name] = []);
    graph.edges.forEach(edge => {
      adj[edge.from].push({ node: edge.to, weight: edge.distance });
      adj[edge.to].push({ node: edge.from, weight: edge.distance });
    });

    while (pq.size > 0) {
      let closestNode = '';
      let minDistance = Infinity;

      for (const node of pq) {
        if (distances[node] < minDistance) {
          minDistance = distances[node];
          closestNode = node;
        }
      }
      
      if (!closestNode || distances[closestNode] === Infinity) break;

      pq.delete(closestNode);

      if (closestNode === endNode) {
        const path: string[] = [];
        let currentNode: string | null = endNode;
        while (currentNode) {
          path.unshift(currentNode);
          currentNode = previous[currentNode];
        }
        return { path, distance: distances[endNode] };
      }

      adj[closestNode]?.forEach(neighbor => {
        const newDist = distances[closestNode] + neighbor.weight;
        if (newDist < distances[neighbor.node]) {
          distances[neighbor.node] = newDist;
          previous[neighbor.node] = closestNode;
        }
      });
    }

    return null; // Path not found
  }
}
