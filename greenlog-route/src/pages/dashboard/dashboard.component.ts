
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class DashboardComponent {
  private dataService = inject(DataService);

  totalTrucks = computed(() => this.dataService.trucks().length);
  totalPoints = computed(() => this.dataService.collectionPoints().length);
  totalRoutes = computed(() => this.dataService.routes().length);
  totalItineraries = computed(() => this.dataService.itineraries().length);
  
  graph = this.dataService.graph();

  // Approximate positions based on the user's document image for a stable layout
  nodePositions: { [key: string]: { x: number; y: number } } = {
    'Setor das Palmeiras': { x: 50, y: 150 },
    'Vila Nova': { x: 150, y: 200 },
    'Jardim América': { x: 250, y: 120 },
    'Residencial Esperança': { x: 180, y: 350 },
    'Ecoparque Sul': { x: 200, y: 480 },
    'Setor Industrial Norte': { x: 350, y: 450 },
    'Bela Vista': { x: 450, y: 500 },
    'Nova Alvorada': { x: 380, y: 380 },
    'Setor Oeste': { x: 450, y: 350 },
    'Vale do Cerrado': { x: 300, y: 280 },
    'Colina Azul': { x: 350, y: 180 },
    'Lago Azul': { x: 450, y: 80 },
    'Setor Central II': { x: 550, y: 150 },
    'Distrito Industrial': { x: 500, y: 250 },
    'Alto da Serra': { x: 650, y: 200 },
    'Recanto Verde': { x: 750, y: 280 },
    'Centro': { x: 580, y: 350 },
    'Morada do Sol': { x: 600, y: 450 },
    'Setor Leste': { x: 700, y: 380 },
    'Residencial Florença': { x: 750, y: 480 },
  };
}
