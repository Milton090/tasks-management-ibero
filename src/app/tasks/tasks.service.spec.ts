import { TasksService } from './tasks.service';

describe('TasksService', () => {
  let service: TasksService;

  const sampleTask = (id: number, title = 'Tarea de prueba'): Task => ({
    id,
    title,
    dueDate: '2030-01-01',
    isCompleted: false,
    people: []
  });

  beforeEach(() => {
    localStorage.clear();
    service = new TasksService();
  });

  it('inicia con una lista vacia si no hay datos guardados', () => {
    expect(service.tasksSubject.value).toEqual([]);
  });

  it('agrega una tarea y la guarda en el localStorage', () => {
    service.addTask(sampleTask(1));

    expect(service.tasksSubject.value.length).toBe(1);
    expect(JSON.parse(localStorage.getItem('tasks')!).length).toBe(1);
  });

  it('cambia el estado de una tarea', () => {
    service.addTask(sampleTask(1));

    expect(service.markAsComplete(1)).toBeTrue();
    expect(service.tasksSubject.value[0].isCompleted).toBeTrue();
  });

  it('edita una tarea existente', () => {
    service.addTask(sampleTask(1));

    expect(service.updateTask(sampleTask(1, 'Titulo editado'))).toBeTrue();
    expect(service.tasksSubject.value[0].title).toBe('Titulo editado');
  });

  it('elimina una tarea existente', () => {
    service.addTask(sampleTask(1));
    service.addTask(sampleTask(2));

    expect(service.deleteTask(1)).toBeTrue();
    expect(service.tasksSubject.value.map(t => t.id)).toEqual([2]);
  });

  it('devuelve false al operar sobre una tarea que no existe', () => {
    expect(service.markAsComplete(99)).toBeFalse();
    expect(service.deleteTask(99)).toBeFalse();
    expect(service.updateTask(sampleTask(99))).toBeFalse();
  });

  it('no falla si el localStorage tiene datos dañados', () => {
    localStorage.setItem('tasks', '{esto no es JSON');

    const newService = new TasksService();

    expect(newService.tasksSubject.value).toEqual([]);
  });
});
