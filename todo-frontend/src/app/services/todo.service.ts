// Service : le seul endroit qui parle au backend pour les tâches
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Todo, TodoFormData } from '../interfaces/todo';

@Injectable({ providedIn: 'root' })   // une seule instance pour toute l'application
export class TodoService {
  private http = inject(HttpClient);
  private url = '/api/todos';         // le proxy remplace /api par http://localhost:3000

  // Chaque méthode retourne un Observable : la requête ne part qu'au subscribe()
  getTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(this.url);
  }

  getTodoById(id: string): Observable<Todo> {
    return this.http.get<Todo>(`${this.url}/${id}`);
  }

  // L'énoncé parle de put (ancienne version db.json) ; notre backend crée avec POST /todos/new
  addTodo(todo: TodoFormData): Observable<Todo> {
    return this.http.post<Todo>(`${this.url}/new`, todo);
  }

  // De même, la modification utilise PUT /todos/:id
  updateTodo(todo: Todo): Observable<Todo> {
    return this.http.put<Todo>(`${this.url}/${todo._id}`, todo);
  }

  deleteTodo(todo: Todo): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.url}/${todo._id}`);
  }
}
