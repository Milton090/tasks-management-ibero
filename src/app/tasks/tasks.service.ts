import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class TasksService {
  private readonly STORAGE_KEY = 'tasks';

  public tasksSubject = new BehaviorSubject<Task[]>(this.loadTasks());

  private loadTasks(): Task[] {
    try {
      const storedTasks = localStorage.getItem(this.STORAGE_KEY);
      return storedTasks ? JSON.parse(storedTasks) : [];
    } catch {
      return [];
    }
  }

  // Punto unico para actualizar la lista en memoria y en el localStorage
  private saveTasks(tasks: Task[]): void {
    this.tasksSubject.next(tasks);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
  }

  private exists(id: number): boolean {
    return this.tasksSubject.value.some((task) => task.id === id);
  }

  addTask(task: Task) {
    this.saveTasks([...this.tasksSubject.value, task]);
  }

  markAsComplete(id: number): boolean {
    if (!this.exists(id)) {
      return false;
    }

    this.saveTasks(
      this.tasksSubject.value.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task,
      ),
    );

    return true;
  }

  deleteTask(id: number): boolean {
    if (!this.exists(id)) {
      return false;
    }

    this.saveTasks(this.tasksSubject.value.filter((task) => task.id !== id));

    return true;
  }

  updateTask(updatedTask: Task): boolean {
    if (!this.exists(updatedTask.id)) {
      return false;
    }

    this.saveTasks(
      this.tasksSubject.value.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );

    return true;
  }
}
