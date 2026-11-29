import { Component } from '@angular/core';
import { TasksService } from '../tasks.service';
import { TaskFormComponent } from '../task-form/task-form.component';
import { MatDialog } from '@angular/material/dialog';


@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent {
  selectedFilter: string = 'all';
  searchText: string = '';
  tasks: Task[] = [];
  currentPage = 1;
  pageSize = 5;

  taskToEdit: Task | null = null;

  constructor(
    private taskService: TasksService,
    private dialog: MatDialog
  ) { }

  ngOnInit() {
    this.taskService.tasksSubject.subscribe(tasks => {
      this.tasks = tasks;
    });
  }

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

  get filteredTasks() {
    return this.matchingTasks.slice((this.currentPage - 1) * this.pageSize, this.currentPage * this.pageSize);
  }
  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedTasks(): number {
    return this.tasks.filter(task => task.isCompleted).length;
  }

  get pendingTasks(): number {
    return this.tasks.filter(task => !task.isCompleted).length;
  }
  
  setFilter(filter: string) {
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

  
  //verifica si una tarea esta vencida
  isOverdue(task: Task): boolean {
    if (task.isCompleted || !task.dueDate) {
      return false;
    }

    const today = new Date();
    const currentDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-');
    return task.dueDate < currentDate;

  }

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

