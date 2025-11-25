export interface Equipment {
  id: string; 
  name: string;
  model: string;
  serialNumber: string;
  manufacturer: string;
  purchaseDate: string; 
  warrantyMonths: number;
  department: 'IT Department' | 'Finance Department' | 'Operations' | 'Human Resources' | 'Administration';
  location: string;
  price: number;
  condition: 'New' | 'Good' | 'Fair' | 'Poor';
  notes?: string;
  createdAt: string;
}
