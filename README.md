# Tasks Management

Este proyecto fue generado con [Angular CLI](https://github.com/angular/angular-cli) version 16.0.1.

Para el despliegue de la aplicación se utilizó Docker, para la creación de la imagen y el contenedor.

**Video explicativo:** Para ver el video explicativo haz clic [aqui](https://www.youtube.com/watch?v=ah7520J54dc&ab_channel=Milton)

## Pre requisitos
Asegurese de tener instalado Docker, puede instalarlo desde [aqui](https://www.docker.com/products/docker-desktop)

## Despliegue

Para desplegar la aplicación, primero debe clonar el repositorio, luego debe ejecutar el siguiente comando en la raíz del proyecto:

```bash
docker compose up
```

Este comando creará la imagen de la aplicación y el contenedor, luego la aplicación estará disponible en [http://localhost:7700/](http://localhost:7700/tasks)

El puerto `7700` es el puerto por defecto, si desea cambiarlo, puede hacerlo en el archivo `docker-compose.yml` en la raíz del proyecto.

## Desarrollo

Para ejecutar la aplicación en modo desarrollo, ejecute el siguiente comando en la raíz del proyecto:

```bash
ng serve
```


>**Nota:** Esta opcion no es recomendada debido posibles problemas de versiones de Node y Angular dependiendo de la configuración de su máquina. Por lo que se recomienda el uso de Docker.

## Estructura del proyecto y mantenimiento realizado
El módulo principal está en src/app/tasks/ y se compone de:
-
tasks.service.ts: guarda y lee las tareas del localStorage. Toda la lectura y el guardado pasan por los
métodos loadTasks() y saveTasks()
.
-
task-list/: muestra la tabla de tareas con sus filtros, búsqueda, paginación y estado (completada,
pendiente o vencida).
-
task-form/: formulario para crear y editar tareas con sus personas asociadas.
### Mantenimiento (Tarea 6 - Reingeniería)
- Se centralizó el guardado de datos en el servicio y se agregó manejo de datos dañados.
- Se agregaron pruebas unitarias del servicio (tasks.service.spec.ts).
- Se tiparon los filtros de la lista y se separó el cálculo de la fecha actual.
- Se corrigió la generación de identificadores para evitar tareas con el mismo id.
- Se eliminó código duplicado en el formulario con el método createPersonGroup()
.
Para ejecutar las pruebas del servicio:
npx ng test --watch=false --include=src/app/tasks/tasks.service.spec.ts