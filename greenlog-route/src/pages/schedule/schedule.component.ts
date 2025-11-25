
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { Itinerary, RouteInfo, Truck } from '../../models';

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  itineraries: { itinerary: Itinerary; truck: Truck | undefined; route: RouteInfo | undefined; }[];
}

@Component({
  selector: 'app-schedule',
  templateUrl: './schedule.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule],
})
export class ScheduleComponent {
  dataService = inject(DataService);
  
  currentDate = signal(new Date());
  
  // Modal state
  isModalOpen = signal(false);
  selectedDate = signal<Date | null>(null);
  selectedTruckId = signal('');
  selectedRouteId = signal('');
  scheduleError = signal('');

  monthName = computed(() => {
    const date = this.currentDate();
    const month = date.toLocaleString('pt-BR', { month: 'long' });
    return month.charAt(0).toUpperCase() + month.slice(1) + ' de ' + date.getFullYear();
  });

  calendarGrid = computed(() => {
    const date = this.currentDate();
    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    const firstDayOfWeek = firstDayOfMonth.getDay(); 
    const daysInMonth = lastDayOfMonth.getDate();

    const grid: CalendarDay[] = [];
    
    // Days from previous month
    for (let i = 0; i < firstDayOfWeek; i++) {
        const prevMonthDate = new Date(year, month, 0);
        prevMonthDate.setDate(prevMonthDate.getDate() - i);
        grid.unshift({ date: prevMonthDate, isCurrentMonth: false, itineraries: [] });
    }

    // Days of current month
    for (let day = 1; day <= daysInMonth; day++) {
        const fullDate = new Date(year, month, day);
        const dateString = this.formatDate(fullDate);
        const dayItineraries = this.dataService.itineraries()
            .filter(it => it.date === dateString)
            .map(itinerary => ({
                itinerary,
                truck: this.dataService.trucks().find(t => t.id === itinerary.truckId),
                route: this.dataService.routes().find(r => r.id === itinerary.routeId)
            }));
        grid.push({ date: fullDate, isCurrentMonth: true, itineraries: dayItineraries });
    }

    // Days from next month
    const remainingCells = 42 - grid.length; // 6 weeks * 7 days
    for (let i = 1; i <= remainingCells; i++) {
        grid.push({ date: new Date(year, month + 1, i), isCurrentMonth: false, itineraries: [] });
    }

    return grid;
  });

  changeMonth(offset: number) {
    this.currentDate.update(d => {
      const newDate = new Date(d);
      newDate.setMonth(d.getMonth() + offset);
      return newDate;
    });
  }
  
  openModal(day: CalendarDay) {
    if (!day.isCurrentMonth) return;
    this.selectedDate.set(day.date);
    this.isModalOpen.set(true);
    this.selectedTruckId.set('');
    this.selectedRouteId.set('');
    this.scheduleError.set('');
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  saveItinerary() {
    const date = this.selectedDate();
    if (!date || !this.selectedTruckId() || !this.selectedRouteId()) {
      this.scheduleError.set('Por favor, selecione um caminhão e uma rota.');
      return;
    }
    const success = this.dataService.addItinerary({
      date: this.formatDate(date),
      truckId: this.selectedTruckId(),
      routeId: this.selectedRouteId()
    });
    
    if (success) {
      this.closeModal();
    } else {
      const truck = this.dataService.trucks().find(t => t.id === this.selectedTruckId());
      this.scheduleError.set(`Caminhão ${truck?.plate} já está agendado neste dia.`);
    }
  }

  removeItinerary(id: string) {
    this.dataService.removeItinerary(id);
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }
}
