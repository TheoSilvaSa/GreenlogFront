
import { ChangeDetectionStrategy, Component, inject, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { CollectionPoint, WasteType } from '../../models';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormArray } from '@angular/forms';


@Component({
  selector: 'app-collection-points',
  templateUrl: './collection-points.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule],
})
export class CollectionPointsComponent {
  dataService = inject(DataService);
  private fb = inject(FormBuilder);

  isModalOpen = signal(false);
  editingPoint: WritableSignal<CollectionPoint | null> = signal(null);
  pointForm: FormGroup;
  
  readonly allWasteTypes: WasteType[] = ['plástico', 'papel', 'metal', 'orgânico'];

  constructor() {
    this.pointForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      responsible: ['', Validators.required],
      contact: ['', Validators.required],
      address: ['', Validators.required],
      wasteTypes: this.fb.array([], Validators.required),
    });
  }

  get wasteTypesFormArray() {
    return this.pointForm.controls['wasteTypes'] as FormArray;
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

  openModal(point: CollectionPoint | null = null) {
    this.editingPoint.set(point);
    this.pointForm.reset();
    this.wasteTypesFormArray.clear();

    if (point) {
      this.pointForm.patchValue(point);
      point.wasteTypes.forEach(type => this.wasteTypesFormArray.push(this.fb.control(type)));
    }
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.editingPoint.set(null);
  }

  savePoint() {
    if (this.pointForm.invalid) {
      return;
    }
    
    const formValue = this.pointForm.getRawValue();

    if (this.editingPoint()) {
      this.dataService.updateCollectionPoint(formValue);
    } else {
      const { id, ...newPoint } = formValue;
      this.dataService.addCollectionPoint(newPoint);
    }
    this.closeModal();
  }

  deletePoint(id: string) {
    if (confirm('Tem certeza que deseja excluir este ponto de coleta?')) {
        this.dataService.deleteCollectionPoint(id);
    }
  }
}
