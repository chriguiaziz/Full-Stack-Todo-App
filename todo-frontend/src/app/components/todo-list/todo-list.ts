// Composant père : affiche la liste et ouvre les trois fenêtres modales (ses fils)
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCheck, faList, faPenToSquare, faTrash, faX } from '@fortawesome/free-solid-svg-icons';
import { TodoDirective } from '../../directives/todo-directive';
import { Todo } from '../../interfaces/todo';
import { TodoPipe } from '../../pipes/todo-pipe';
import { TodoService } from '../../services/todo.service';
import { TodoDetail } from '../todo-detail/todo-detail';
import { TodoTemplateDrivenForm } from '../todo-template-driven-form/todo-template-driven-form';
import { UpdateTodo } from '../update-todo/update-todo';

@Component({
  // Tout ce que le template utilise : composants, directive, pipe
  imports: [FaIconComponent, TodoDirective, TodoPipe, TodoDetail, UpdateTodo, TodoTemplateDrivenForm],
  selector: 'app-todo-list',
  styleUrl: './todo-list.css',
  templateUrl: './todo-list.html',
})
export class TodoList implements OnInit {
  private todoService = inject(TodoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // Les icônes doivent être des propriétés de la classe pour être lues par le template
  faCheck = faCheck;
  faX = faX;
  faList = faList;
  faPenToSquare = faPenToSquare;
  faTrash = faTrash;

  // État de l'écran, dans des signaux : on lit avec todos(), on écrit avec set() ou update()
  todos = signal<Todo[]>([]);
  selectedTodo = signal<Todo | null>(null);   // todo affiché en détail
  todoToUpdate = signal<Todo | null>(null);   // todo en cours de modification
  showForm = signal(false);                   // formulaire d'ajout visible ?
  errorMessage = signal('');

  // Exécuté une fois, à la création du composant
  ngOnInit(): void {
    this.showForm.set(this.route.snapshot.data['showForm'] === true);   // route /new
    this.loadTodos();
  }

  loadTodos(): void {
    this.todoService.getTodos().subscribe({
      next: (todos) => this.todos.set(todos),                          // succès
      error: () => this.errorMessage.set('Impossible de charger les tâches. Le backend est-il lancé ?'),
    });
  }

  showDetail(todo: Todo): void {
    this.selectedTodo.set(todo);
  }

  editTodo(todo: Todo): void {
    this.todoToUpdate.set(todo);
  }

  deleteTodo(todo: Todo): void {
    this.todoService.deleteTodo(todo).subscribe({
      // On retire la tâche de la liste seulement après la réponse du serveur
      next: () => this.todos.update((list) => list.filter((t) => t._id !== todo._id)),
      error: () => this.errorMessage.set('La suppression a échoué.'),
    });
  }

  // Appelée quand un fils a modifié une tâche : on remplace l'ancienne version
  onTodoUpdated(updated: Todo): void {
    this.todos.update((list) => list.map((t) => (t._id === updated._id ? updated : t)));
    if (this.selectedTodo()?._id === updated._id) {
      this.selectedTodo.set(updated);        // rafraîchit la fenêtre de détail
    }
    this.todoToUpdate.set(null);             // ferme la fenêtre de modification
  }

  // Fermer le formulaire d'ajout = revenir à l'URL '' (la liste est alors rechargée)
  closeForm(): void {
    this.showForm.set(false);
    this.router.navigate(['']);
  }
}
