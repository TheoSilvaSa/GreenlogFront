import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { RouteInfo } from '../../models';

@Component({
  selector: 'app-route-planner',
  templateUrl: './route-planner.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule],
})
export class RoutePlannerComponent {
  dataService = inject(DataService);

  startPoint = signal<string>('');
  endPoint = signal<string>('');
  routeName = signal('');

  calculatedPath = signal<{ path: string[], distance: number } | null>(null);
  calculationError = signal<string | null>(null);
  saveSuccess = signal<string | null>(null);

  get collectionPointNodes() {
    return this.dataService.graph().nodes.filter(n => n.hasCollectionPoint);
  }

  calculateShortestPath() {
    this.calculatedPath.set(null);
    this.calculationError.set(null);
    this.saveSuccess.set(null);

    if (!this.startPoint() || !this.endPoint()) {
      this.calculationError.set('Por favor, selecione um ponto de partida e de chegada.');
      return;
    }
    if (this.startPoint() === this.endPoint()) {
      this.calculationError.set('O ponto de partida e de chegada não podem ser iguais.');
      return;
    }

    const result = this.dataService.findShortestPath(this.startPoint(), this.endPoint());
    if (result) {
      this.calculatedPath.set(result);
    } else {
      this.calculationError.set('Nenhum caminho foi encontrado entre os pontos selecionados.');
    }
  }
  
  saveRoute() {
    const pathInfo = this.calculatedPath();
    if (!pathInfo || !this.routeName()) return;

    const newRoute: Omit<RouteInfo, 'id'> = {
      name: this.routeName(),
      startPoint: this.startPoint(),
      endPoint: this.endPoint(),
      path: pathInfo.path,
      distance: parseFloat(pathInfo.distance.toFixed(2))
    };

    this.dataService.addRoute(newRoute);
    this.saveSuccess.set(`Rota "${this.routeName()}" foi salva com sucesso!`);
    
    // Reset form
    this.routeName.set('');
    this.startPoint.set('');
    this.endPoint.set('');
    this.calculatedPath.set(null);
  }
}
