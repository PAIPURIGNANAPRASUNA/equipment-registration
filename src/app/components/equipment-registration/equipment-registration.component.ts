import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Equipment } from '../../models/equipment.model';
import { EquipmentStorageService } from '../../../services/equipment-storage.service';
import { Subscription, debounceTime } from 'rxjs';

@Component({
  selector: 'app-equipment-registration',
  templateUrl: './equipment-registration.component.html',
  styleUrls: ['./equipment-registration.component.css']
})
export class EquipmentRegistrationComponent implements OnInit, OnDestroy {

  form!: FormGroup; 
  isLoading = false; 
  successMessage = ''; 
  errorMessage = ''; 
  equipments: Equipment[] = []; // List of registered equipments

  departments = [
    'IT Department',
    'Finance Department',
    'Operations',
    'Human Resources',
    'Administration'
  ];

  conditions = ['New', 'Good', 'Fair', 'Poor'];

  draftSub!: Subscription; // Stores subscription of auto-save valueChanges

  /**
   * Serial Number Pattern Rules:
   * EQ-2024-001
   * LAP-2023
   * PROJ-500-A1
   */
  serialPattern = /^(?:[A-Z]{2,5}-\d{4}-[A-Z0-9]{1,5}|[A-Z]{2,5}-\d{4}|[A-Z]{2,5}-\d{1,4}-[A-Z0-9]{1,5})$/i;

  constructor(
    private fb: FormBuilder, 
    private storage: EquipmentStorageService 
  ) {}

  ngOnInit(): void {
    // Load existing registered equipment list
    this.equipments = this.storage.getAll();

    // Reactive Form initialization with validators
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      model: ['', [Validators.required]],
      serialNumber: ['', [Validators.required, Validators.pattern(this.serialPattern)]],
      manufacturer: ['', [Validators.required]],
      purchaseDate: ['', [Validators.required]],
      warrantyMonths: [12, [Validators.required, Validators.min(1), Validators.max(120)]],
      department: ['', [Validators.required]],
      location: ['', [Validators.required]],
      price: [0, [Validators.required, Validators.min(0)]],
      condition: ['', [Validators.required]],
      notes: ['']
    });

    // Recover saved draft from localStorage if available
    const draft = this.storage.getDraft();
    if (draft) {
      this.form.patchValue(draft);
    }

    // Auto-save form changes to draft (Debounced = waits 500ms after user stops typing)
    this.draftSub = this.form.valueChanges
      .pipe(debounceTime(500))
      .subscribe(val => {
        if (this.form.dirty) {
          this.storage.saveDraft(val);
        }
      });
  }

  ngOnDestroy(): void {
    if (this.draftSub) this.draftSub.unsubscribe();
  }

  // Shortcut for accessing form controls from HTML
  get f(): { [key: string]: AbstractControl } {
    return this.form.controls;
  }

  // Form submit handler
  submit() {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.isLoading) return; 

    this.isLoading = true;

    setTimeout(() => {
      const value = this.form.value;

      const newEquip: Equipment = {
        id: Date.now().toString(), 
        name: value.name,
        model: value.model,
        serialNumber: value.serialNumber,
        manufacturer: value.manufacturer,
        purchaseDate: value.purchaseDate,
        warrantyMonths: Number(value.warrantyMonths),
        department: value.department,
        location: value.location,
        price: Number(value.price),
        condition: value.condition,
        notes: value.notes || '',
        createdAt: new Date().toISOString()
      };

      // Save new record
      this.storage.add(newEquip);
      this.equipments = this.storage.getAll(); // Refresh listing

      this.isLoading = false;
      this.successMessage = 'Equipment registered successfully!'; 

      this.storage.clearDraft(); // Remove saved draft

      // Reset form to default values
      this.form.reset({
        warrantyMonths: 12,
        price: 0
      });
      this.form.markAsPristine();
      this.form.markAsUntouched();

      setTimeout(() => (this.successMessage = ''), 4000); // Auto-hide message
    }, 900);
  }

  // Reset form manually
  resetForm() {
    this.form.reset({
      warrantyMonths: 12,
      price: 0
    });
    this.form.markAsPristine();
    this.form.markAsUntouched();
    this.storage.clearDraft(); // Remove draft
    this.successMessage = '';
    this.errorMessage = '';
  }

  // Delete all registered records
  clearAll() {
    this.storage.clearAll();
    this.equipments = []; // Refresh
  }

  // Export list as JSON file
  exportList() {
    const data = JSON.stringify(this.equipments, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `equipments_${new Date().toISOString().slice(0, 19)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // Utility: Show validation error message in UI
  showError(controlName: string) {
    const control = this.form.get(controlName);
    return control && control.invalid && (control.dirty || control.touched);
  }
}
