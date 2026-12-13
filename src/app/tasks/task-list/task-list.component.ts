import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { TasksService } from '../tasks.service';
import { TaskFormComponent } from '../task-form/task-form.component';
import { MatDialog } from '@angular/material/dialog';

// Filtros válidos de la lista (evita errores al escribir los textos a mano)
export type TaskFilter = 'all' | 'completed' | 'pending';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent implements OnInit, OnDestroy {
  selectedFilter: TaskFilter = 'all';
  searchText: string = '';
  tasks: Task[] = [];
  currentPage = 1;
  pageSize = 5;

  taskToEdit: Task | null = null;

  // Suscripción a la lista de tareas; se cancela al destruir el componente
  private tasksSubscription?: Subscription;

  constructor(
    private taskService: TasksService,
    private dialog: MatDialog
  ) { }

  ngOnInit() {
    this.tasksSubscription = this.taskService.tasksSubject.subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  ngOnDestroy() {
    this.tasksSubscription?.unsubscribe();
  }

  // Tareas que cumplen el filtro y la búsqueda (sin paginar)
  get matchingTasks() {
    let filtered = this.tasks;

    if (this.selectedFilter === 'completed') {
      filtered = filtered.filter(task => task.isCompleted);
    } else if (this.selectedFilter === 'pending') {
      filtered = filtered.filter(task => !task.isCompleted);
    }

    const search = this.searchText.trim().toLowerCase();
    if (search) {
      filtered = filtered.filter(task => task.title.toLowerCase().includes(search));
    }

    return filtered;
  }

  // Tareas de la página actual
  get filteredTasks() {
    return this.matchingTasks.slice((this.currentPage - 1) * this.pageSize, this.currentPage * this.pageSize);
  }

  // Contadores del resumen
  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedTasks(): number {
    return this.tasks.filter(task => task.isCompleted).length;
  }

  get pendingTasks(): number {
    return this.tasks.filter(task => !task.isCompleted).length;
  }

  setFilter(filter: TaskFilter) {
    this.selectedFilter = filter;
    this.currentPage = 1;
  }

  onSearch() {
    this.currentPage = 1;
  }

  markAsCompleted(id: number) {
    this.taskService.markAsComplete(id);
  }

  editTask(task: Task) {
    this.taskToEdit = task;
  }

  // Una tarea está vencida si no está completada y su fecha de entrega ya pasó
  isOverdue(task: Task): boolean {
    if (task.isCompleted || !task.dueDate) {
      return false;
    }
    return task.dueDate < this.getTodayString();
  }

  // Fecha de hoy en formato YYYY-MM-DD (el mismo formato que usa dueDate)
  private getTodayString(): string {
    const today = new Date();
    return [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-');
  }

  // Pide confirmación antes de eliminar
  deleteTask(id: number) {
    const task = this.tasks.find(t => t.id === id);
    if (!task) {
      return;
    }

    const confirmed = confirm(`¿Seguro que deseas eliminar la tarea "${task.title}"?`);
    if (confirmed) {
      this.taskService.deleteTask(id);
    }
  }

  onPageChange(page: number) {
    this.currentPage = page;
  }

  openTaskForm(task?: Task) {
    this.dialog.open(TaskFormComponent, {
      data: task,
      width: '70%',
      height: 'auto',
      disableClose: true
    });
  }
}