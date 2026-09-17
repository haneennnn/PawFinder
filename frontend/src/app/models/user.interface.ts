export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'moderator' | 'petOwner' | 'finder' | 'rescueOrganization';
  createdAt?: string;
  updatedAt?: string;
}