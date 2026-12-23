// Pipe : transforme une valeur dans le template. Ici : date d'échéance -> contour
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'todo',   // utilisation : todo.end_date | todo
})
export class TodoPipe implements PipeTransform {
  transform(endDate: Date | string | null | undefined): string {
    if (!endDate) return '';
    const twoDays = 2 * 24 * 60 * 60 * 1000;   // 2 jours en millisecondes
    // getTime() : nombre de millisecondes depuis le 1er janvier 1970
    const remaining = new Date(endDate).getTime() - new Date().getTime();
    // Moins de 2 jours (ou déjà dépassée) : contour rouge
    return remaining < twoDays ? '2px solid red' : '';
  }
}
