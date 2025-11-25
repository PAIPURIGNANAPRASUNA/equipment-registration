import { Injectable } from '@angular/core';
import { Equipment } from '../app/models/equipment.model';


@Injectable({
  providedIn: 'root'
})
export class EquipmentStorageService {

  
  private STORAGE_KEY = 'registered_equipments_v1'; 
  private DRAFT_KEY = 'equipment_form_draft_v1'; 

  
  getAll(): Equipment[] {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  saveAll(list: Equipment[]) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
  }

  
  add(e: Equipment) {
    const items = this.getAll(); 
    items.unshift(e); 
    this.saveAll(items);
  }

 
  clearAll() {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  saveDraft(data: any) {
    localStorage.setItem(this.DRAFT_KEY, JSON.stringify(data));
  }


  getDraft(): any | null {
    const raw = localStorage.getItem(this.DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  }


  clearDraft() {
    localStorage.removeItem(this.DRAFT_KEY);
  }
}
