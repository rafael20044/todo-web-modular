import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { UiNavbar } from '../../../shared/components';
import { ICategory, ICreateCategory } from '../../../shared/model/category/ICategory';
import { ISubtask } from '../../../shared/model/subtask/ISubtask';
import { ITask, ITaskFormValue, TaskStatus } from '../../../shared/model/task/ITask';
import {
  HomeCategoryModal,
  HomeSidebar,
  HomeSummary,
  HomeTaskList,
  HomeTaskModal,
  HomeToolbar,
} from '../components';
import { AlertService, HttpService, LocalStorageService } from '../../../shared/services';
import { IUser } from '../../../shared/model/user/IUser';
import { environment } from '../../../../environments/environment.development';
import { Const } from '../../../shared/consts/const';
import { ICategoryPage } from '../../../shared/model/category/ICategoryPage';

@Component({
  imports: [
    UiNavbar,
    HomeSummary,
    HomeSidebar,
    HomeToolbar,
    HomeTaskList,
    HomeTaskModal,
    HomeCategoryModal,
  ],
  selector: 'app-home-page',
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage implements OnInit {

  private readonly http = inject(HttpService);
  private readonly storage = inject(LocalStorageService);
  private readonly alert = inject(AlertService);
  private readonly url = `${environment.apiUrl}`;
  protected readonly userName = signal<string>('No user');
  protected readonly userEmail = signal<string>('email@example.com');
  protected readonly categories = signal<readonly ICategory[]>([]);

  ngOnInit(): void {
    this.loadData();
  }


  protected readonly tasks = signal<readonly ITask[]>([
    {
      id: 10,
      userId: '550e8400-e29b-41d4-a716-446655440000',
      categoryId: 1,
      title: 'Preparar presentación trimestral',
      description: 'Incluir métricas de rendimiento del Q4 y proyecciones del equipo.',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      dueDate: '2026-11-30 18:00',
      completedAt: null,
      subtasks: [
        {
          id: 100,
          taskId: 10,
          title: 'Exportar gráficos de ventas validados',
          isCompleted: true,
          position: 1,
        },
        {
          id: 101,
          taskId: 10,
          title: 'Consolidar conclusiones ejecutivas',
          isCompleted: false,
          position: 2,
        },
      ],
    },
    {
      id: 11,
      userId: '550e8400-e29b-41d4-a716-446655440000',
      categoryId: 3,
      title: 'Conectar servicios Angular con endpoints Spring Boot',
      description: 'Implementar llamadas HttpClient con rotación de cookies HttpOnly.',
      status: 'PENDING',
      priority: 'URGENT',
      dueDate: '2026-11-29 12:00',
      completedAt: null,
      subtasks: [],
    },
    {
      id: 12,
      userId: '550e8400-e29b-41d4-a716-446655440000',
      categoryId: 2,
      title: 'Definir sistema de diseño editorial con Tailwind v4',
      description: 'Aplicar paleta 60-30-10 y componentes standalone con Signals.',
      status: 'COMPLETED',
      priority: 'MEDIUM',
      dueDate: '2026-11-25 16:00',
      completedAt: '2026-11-25T15:30:00',
      subtasks: [],
    },
  ]);

  protected readonly selectedCategoryId = signal<number | null>(null);
  protected readonly selectedStatus = signal<TaskStatus | 'ALL'>('ALL');
  protected readonly searchQuery = signal<string>('');

  protected readonly isTaskModalOpen = signal<boolean>(false);
  protected readonly editingTask = signal<ITask | null>(null);

  protected readonly isCategoryModalOpen = signal<boolean>(false);
  protected readonly editingCategory = signal<ICategory | null>(null);

  protected readonly filteredTasks = computed(() => {
    const categoryId = this.selectedCategoryId();
    const status = this.selectedStatus();
    const query = this.searchQuery().trim().toLowerCase();

    return this.tasks().filter((task) => {
      const matchesCategory = categoryId === null || task.categoryId === categoryId;
      const matchesStatus = status === 'ALL' || task.status === status;
      const matchesQuery = !query || task.title.toLowerCase().includes(query);
      return matchesCategory && matchesStatus && matchesQuery;
    });
  });

  protected readonly pendingCount = computed(
    () => this.tasks().filter((t) => t.status === 'PENDING').length,
  );
  protected readonly inProgressCount = computed(
    () => this.tasks().filter((t) => t.status === 'IN_PROGRESS').length,
  );
  protected readonly completedCount = computed(
    () => this.tasks().filter((t) => t.status === 'COMPLETED').length,
  );

  protected openCreateTaskModal(): void {
    this.editingTask.set(null);
    this.isTaskModalOpen.set(true);
  }

  protected openEditTaskModal(task: ITask): void {
    this.editingTask.set(task);
    this.isTaskModalOpen.set(true);
  }

  protected closeTaskModal(): void {
    this.isTaskModalOpen.set(false);
    this.editingTask.set(null);
  }

  protected onSaveTask(formValue: ITaskFormValue): void {
    const current = this.editingTask();
    if (current) {
      this.tasks.update((list) =>
        list.map((item) =>
          item.id === current.id
            ? {
                ...item,
                title: formValue.title,
                description: formValue.description || null,
                categoryId: formValue.categoryId,
                priority: formValue.priority,
                status: formValue.status,
                dueDate: formValue.dueDate || null,
              }
            : item,
        ),
      );
    } else {
      const newTask: ITask = {
        id: Date.now(),
        userId: '550e8400-e29b-41d4-a716-446655440000',
        categoryId: formValue.categoryId,
        title: formValue.title,
        description: formValue.description || null,
        status: formValue.status,
        priority: formValue.priority,
        dueDate: formValue.dueDate || null,
        completedAt: formValue.status === 'COMPLETED' ? new Date().toISOString() : null,
        subtasks: [],
      };
      this.tasks.update((list) => [newTask, ...list]);
    }
    this.closeTaskModal();
  }

  protected onDeleteTask(taskId: number): void {
    this.tasks.update((list) => list.filter((item) => item.id !== taskId));
  }

  protected onToggleTaskCompleted(task: ITask): void {
    const nextStatus: TaskStatus = task.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED';
    this.tasks.update((list) =>
      list.map((item) =>
        item.id === task.id
          ? {
              ...item,
              status: nextStatus,
              completedAt: nextStatus === 'COMPLETED' ? new Date().toISOString() : null,
            }
          : item,
      ),
    );
  }

  protected onAddSubtask(payload: { taskId: number; title: string }): void {
    this.tasks.update((list) =>
      list.map((task) => {
        if (task.id !== payload.taskId) {
          return task;
        }
        const currentSubtasks = task.subtasks ?? [];
        const newSubtask: ISubtask = {
          id: Date.now(),
          taskId: task.id,
          title: payload.title,
          isCompleted: false,
          position: currentSubtasks.length + 1,
        };
        return {
          ...task,
          subtasks: [...currentSubtasks, newSubtask],
        };
      }),
    );
  }

  protected onToggleSubtaskCompleted(payload: { taskId: number; subtask: ISubtask }): void {
    this.tasks.update((list) =>
      list.map((task) => {
        if (task.id !== payload.taskId) {
          return task;
        }
        return {
          ...task,
          subtasks: (task.subtasks ?? []).map((sub) =>
            sub.id === payload.subtask.id ? { ...sub, isCompleted: !sub.isCompleted } : sub,
          ),
        };
      }),
    );
  }

  protected onDeleteSubtask(payload: { taskId: number; subtaskId: number }): void {
    this.tasks.update((list) =>
      list.map((task) => {
        if (task.id !== payload.taskId) {
          return task;
        }
        return {
          ...task,
          subtasks: (task.subtasks ?? []).filter((sub) => sub.id !== payload.subtaskId),
        };
      }),
    );
  }

  protected openCreateCategoryModal(): void {
    this.editingCategory.set(null);
    this.isCategoryModalOpen.set(true);
  }

  protected openEditCategoryModal(category: ICategory): void {
    this.editingCategory.set(category);
    this.isCategoryModalOpen.set(true);
  }

  protected closeCategoryModal(): void {
    this.isCategoryModalOpen.set(false);
    this.editingCategory.set(null);
  }

  protected onSaveCategory(formValue: ICreateCategory): void {
    const current = this.editingCategory();
    if (current) {
      this.categories.update((list) =>
        list.map((cat) =>
          cat.id === current.id ? { ...cat, name: formValue.name, color: formValue.color } : cat,
        ),
      );
    } else {
      const newCategory: ICategory = {
        id: Date.now(),
        userId: '550e8400-e29b-41d4-a716-446655440000',
        name: formValue.name,
        color: formValue.color,
      };
      this.categories.update((list) => [...list, newCategory]);
    }
    this.closeCategoryModal();
  }

  protected onDeleteCategory(categoryId: number): void {
    this.categories.update((list) => list.filter((cat) => cat.id !== categoryId));
    if (this.selectedCategoryId() === categoryId) {
      this.selectedCategoryId.set(null);
    }
  }

  private loadData(){
    this.loadUser();
    this.loadCategories();
  }

  private loadUser(){
    const id = this.storage.getItem(Const.USER_ID);

    if (!id) {
      console.error('Error al obtener el id');
      return;
    }

    const url = `${this.url}${environment.endpoints.users}/${id}`;
    const response = this.http.get<IUser>(url);

    if (!response) {
      console.error('Error al obtener el usuario');
       return;
    }

    response.subscribe({
      next: (data) => {
        this.userName.set(data.username);
        this.userEmail.set(data.email);
      },
      error: (error) => {
        console.error('Error al obtener el usuario');
        this.showAlertError(error.error.message);
      }
    });
  }

  private loadCategories(){
    const id = this.storage.getItem(Const.USER_ID);

    if (!id) {
      console.error('Error al obtener el id');
      return;
    }

    const url = `${this.url}${environment.endpoints.categories}?&userId=${id}&page=0&size=10`;
    const response = this.http.get<ICategoryPage>(url);

    if (!response) {
      console.error('Error al obtener las categorías');
       return;
    }

    response.subscribe({
      next: (data) => {
        this.categories.set(data.content);
      },
      error: (error) => {
        console.error('Error al obtener las categorías');
        this.showAlertError(error.error.message);
      }
    });
  }



  private showAlertError(message: string){
    this.alert.error(message);
  }

}
