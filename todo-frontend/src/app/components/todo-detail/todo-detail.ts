// Composant fils : fenêtre de détail d'une tâche
import { DatePipe } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { Todo } from '../../interfaces/todo';
import { TodoService } from '../../services/todo.service';

@Component({
  imports: [DatePipe, FaIconComponent],
  selector: 'app-todo-detail',
  styleUrl: './todo-detail.css',
  templateUrl: './todo-detail.html',
})
export class TodoDetail {
  private todoService = inject(TodoService);
  faCheck = faCheck;

  todo = input.required<Todo>();   // entrée : donnée reçue du père (équivaut à @Input)
  closed = output<void>();         // sorties : événements envoyés au père (équivaut à @Output)
  updated = output<Todo>();

  // Inverse l'état done / not done puis prévient le père
  updateTodo(todo: Todo): void {
    // { ...todo, done: ... } : copie de l'objet avec un seul champ changé
    this.todoService.updateTodo({ ...todo, done: !todo.done })
      .subscribe((saved) => this.updated.emit(saved));
  }
}
