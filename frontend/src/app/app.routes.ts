import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { Profile } from './pages/profile/profile';

import { PetReports } from './pages/pet-reports/pet-reports';
import { PetReportDetails } from './pages/pet-report-details/pet-report-details';

import { FoundPetReports } from './pages/found-pet-reports/found-pet-reports';
import { FoundPetReportDetails } from './pages/found-pet-report-details/found-pet-report-details';

import { Claims } from './pages/claims/claims';
import { RescueCases } from './pages/rescue-cases/rescue-cases';

import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'signup',
    component: Signup
  },

  {
  path: 'profile',
  component: Profile,
  canActivate: [authGuard]
  },

  {
  path: 'pet-reports',
  component: PetReports
  },

{
  path: 'pet-reports/:id',
  component: PetReportDetails
},

{
  path: 'found-pet-reports',
  component: FoundPetReports
},

{
  path: 'found-pet-reports/:id',
  component: FoundPetReportDetails
},

{
  path: 'claims',
  component: Claims,
  canActivate: [authGuard]
},

  {
    path: 'rescue-cases',
    component: RescueCases
  },

  {
    path: '**',
    redirectTo: ''
  }
];
