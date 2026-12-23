// Formulaire "orienté template" : la logique (validation, liaison) est écrite dans le HTML
import { Component, inject, output, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { TodoFormData } from '../../interfaces/todo';
import { TodoService } from '../../services/todo.service';

@Component({
  imports: [FormsModule],   // nécessaire pour ngModel et ngForm
  selector: 'app-todo-template-driven-form',
  styleUrl: './todo-template-driven-form.css',
  templateUrl: './todo-template-driven-form.html',
})
export class TodoTemplateDrivenForm {
  private todoService = inject(TodoService);

  closed = output<void>();
  added = output<void>();

  // Objet rempli par les champs grâce à [(ngModel)]
  newTodo: TodoFormData = { name: '', description: '', end_date: '' };
  errorMessage = signal('');

  addTodo(form: NgForm): void {
    if (form.invalid) return;
    this.todoService.addTodo(this.newTodo).subscribe({
      next: () => this.added.emit(),
      error: () => this.errorMessage.set("L'ajout a échoué."),
    });
  }
}
