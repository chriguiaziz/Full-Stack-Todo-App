// Directive d'attribut : ajoute une ombre à l'élément survolé
import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[appTodo]',   // s'utilise comme un attribut : <div appTodo>
})
export class TodoDirective {
  // ElementRef donne accès à l'élément HTML qui porte la directive
  private element = inject<ElementRef<HTMLElement>>(ElementRef);

  setShadow(shadow: string): void {
    this.element.nativeElement.style.boxShadow = shadow;
  }

  // HostListener : écoute un événement de l'élément hôte
  @HostListener('mouseenter') onMouseEnter(): void {
    this.setShadow('5px 5px 10px 2px rgba(0,0,0,.5)');
  }

  @HostListener('mouseleave') onMouseLeave(): void {
    this.setShadow('none');
  }
}
