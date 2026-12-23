// Modification d'une tâche : même formulaire que l'ajout, pré-rempli
import { Component, inject, input, OnInit, output, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Todo, TodoFormData } from '../../interfaces/todo';
import { TodoService } from '../../services/todo.service';

@Component({
  imports: [FormsModule],
  selector: 'app-update-todo',
  styleUrl: './update-todo.css',
  templateUrl: './update-todo.html',
})
export class UpdateTodo implements OnInit {
  private todoService = inject(TodoService);

  todo = input.required<Todo>();     // tâche choisie dans la liste
  closed = output<void>();
  updated = output<Todo>();

  // Copie de travail : la liste ne change pas tant qu'on n'a pas validé
  formData: TodoFormData = { name: '', description: '', end_date: '' };
  errorMessage = signal('');

  // Les entrées sont disponibles dans ngOnInit (pas dans le constructeur)
  ngOnInit(): void {
    const todo = this.todo();
    this.formData = {
      name: todo.name,
      description: todo.description,
      // '2026-12-25T00:00:00.000Z' -> '2026-12-25' (format attendu par type="date")
      end_date: todo.end_date ? new Date(todo.end_date).toISOString().slice(0, 10) : '',
    };
  }

  updateTodo(form: NgForm): void {
    if (form.invalid) return;
    // On garde les anciens champs (_id, done...) et on remplace ceux du formulaire
    const changed: Todo = {
      ...this.todo(),
      name: this.formData.name,
      description: this.formData.description,
      end_date: new Date(this.formData.end_date),
    };
    this.todoService.updateTodo(changed).subscribe({
      next: (saved) => this.updated.emit(saved),
      error: () => this.errorMessage.set('La modification a échoué.'),
    });
  }
}
