import { TestBed } from '@angular/core/testing';

import { EquipmentStorageService } from './equipment-storage.service';

describe('EquipmentStorageService', () => {
  let service: EquipmentStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EquipmentStorageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
