import { Routes } from '@angular/router';
import { WelcomeComponent } from './pages/welcome/welcome';
import { FeedComponent } from './pages/feed/feed';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';


export const routes: Routes = [
  {
    path: '',
    component: WelcomeComponent
  },
  {
    path: 'feed',
    component: FeedComponent
  },
  {
    path: 'auth/login',
    component: LoginComponent
  },
  {
    path: 'auth/register',
    component: RegisterComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];
