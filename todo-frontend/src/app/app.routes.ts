// Table de routage : URL -> composant
import { Routes } from '@angular/router';
import { TodoList } from './components/todo-list/todo-list';
import { TodoReactiveForm } from './components/todo-reactive-form/todo-reactive-form';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  // canActivate : la page n'est accessible que si le guard répond true
  { path: '', component: TodoList, canActivate: [authGuard] },
  // Même liste, avec le formulaire d'ajout ouvert (bouton "New")
  { path: 'new', component: TodoList, canActivate: [authGuard], data: { showForm: true } },
  { path: 'login', component: TodoReactiveForm },
  // Toute autre URL est redirigée vers la liste (cette route doit rester la dernière)
  { path: '**', redirectTo: '' },
];
