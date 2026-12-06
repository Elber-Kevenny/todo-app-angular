import { Component, ElementRef, EventEmitter, HostListener, Input, Output, signal, viewChild } from '@angular/core';
import { Todo } from '../../app';

@Component({
  selector: 'app-todo-list',
  imports: [],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
})
export class TodoList {
  focado = signal(false);

  private areaEdicao = viewChild<ElementRef<HTMLElement>>("areaEdicao")

  @Input() listaTarefas: Todo[] = [];
  @Input() tarefaEdit: number | null = null;

  @Output() handleCompleted = new EventEmitter<number>();

  @Output() handleIsEditing = new EventEmitter<number>();

  marcarTarefa(id: number) {
    this.handleCompleted.emit(id);
  }

  handleEditing(id: number) {
    this.handleIsEditing.emit(id);
    this.focado.set(true);
  }

  @HostListener("document:click", ["$event"])

  clicarFora(event: MouseEvent): void {
    const container = this.areaEdicao()?.nativeElement;
    const alvo = event.target as Node | null;

    if(container && alvo && !container.contains(alvo)) {
      this.focado.set(false);
    }
  }
}
