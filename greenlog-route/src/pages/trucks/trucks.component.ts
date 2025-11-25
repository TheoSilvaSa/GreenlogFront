
import { ChangeDetectionStrategy, Component, inject, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Truck, WasteType } from '../../models';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormArray } from '@angular/forms';

@Component({
  selector: 'app-trucks',
  templateUrl: './trucks.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule],
})
export class TrucksComponent {
  dataService = inject(DataService);
  private fb = inject(FormBuilder);

  isModalOpen = signal(false);
  editingTruck: WritableSignal<Truck | null> = signal(null);
  truckForm: FormGroup;
  
  readonly allWasteTypes: WasteType[] = ['plástico', 'papel', 'metal', 'orgânico'];

  constructor() {
    this.truckForm = this.fb.group({
      id: [null],
      plate: ['', [Validators.required, Validators.pattern('^[A-Z]{3}-[0-9]{3}$')]],
      driver: ['', Validators.required],
      capacityKg: [null, [Validators.required, Validators.min(1000)]],
      wasteTypes: this.fb.array([], Validators.required),
    });
  }
  
  get wasteTypesFormArray() {
    return this.truckForm.controls['wasteTypes'] as FormArray;
  }
  
  onWasteTypeChange(e: Event) {
    const input = e.target as HTMLInputElement;
    if (input.checked) {
      this.wasteTypesFormArray.push(this.fb.control(input.value));
    } else {
       const index = this.wasteTypesFormArray.controls.findIndex(x => x.value === input.value);
       this.wasteTypesFormArray.removeAt(index);
    }
  }

  openModal(truck: Truck | null = null) {
    this.editingTruck.set(truck);
    this.truckForm.reset();
    this.wasteTypesFormArray.clear();
    
    if (truck) {
      this.truckForm.patchValue(truck);
      truck.wasteTypes.forEach(type => this.wasteTypesFormArray.push(this.fb.control(type)));
    }
    
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.editingTruck.set(null);
  }

  saveTruck() {
    if (this.truckForm.invalid) {
      return;
    }

    const formValue = this.truckForm.getRawValue();

    if (this.editingTruck()) {
      this.dataService.updateTruck(formValue);
    } else {
      const { id, ...newTruck } = formValue;
      this.dataService.addTruck(newTruck);
    }
    this.closeModal();
  }
  
  deleteTruck(id: string) {
    if (confirm('Tem certeza que deseja excluir este caminhão?')) {
        this.dataService.deleteTruck(id);
    }
  }
}
