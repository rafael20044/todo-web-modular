import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  SelectOption,
  UiButton,
  UiInput,
  UiModal,
  UiSelect,
  UiTextarea,
} from '../../../../shared/components';
import { ICategory } from '../../../../shared/model/category/ICategory';
import { ITask, ITaskFormValue, TaskPriority, TaskStatus } from '../../../../shared/model/task/ITask';

@Component({
  imports: [ReactiveFormsModule, UiModal, UiInput, UiTextarea, UiSelect, UiButton],
  selector: 'app-home-task-modal',
  templateUrl: './home-task-modal.html',
  styleUrl: './home-task-modal.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeTaskModal {
  private readonly fb = inject(NonNullableFormBuilder);

  readonly open = input<boolean>(false);
  readonly editingTask = input<ITask | null>(null);
  readonly categories = input<readonly ICategory[]>([]);

  readonly closed = output<void>();
  readonly saved = output<ITaskFormValue>();

  protected readonly priorityOptions: readonly SelectOption[] = [
    { value: 'LOW', label: 'Baja (LOW)' },
    { value: 'MEDIUM', label: 'Media (MEDIUM)' },
    { value: 'HIGH', label: 'Alta (HIGH)' },
    { value: 'URGENT', label: 'Urgente (URGENT)' },
  ];

  protected readonly statusOptions: readonly SelectOption[] = [
    { value: 'PENDING', label: 'Pendiente (PENDING)' },
    { value: 'IN_PROGRESS', label: 'En curso (IN_PROGRESS)' },
    { value: 'COMPLETED', label: 'Completada (COMPLETED)' },
    { value: 'CANCELLED', label: 'Cancelada (CANCELLED)' },
  ];

  protected readonly categoryOptions = computed<readonly SelectOption[]>(() =>
    this.categories().map((cat) => ({
      value: String(cat.id),
      label: cat.name,
    })),
  );

  protected readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
    description: ['', [Validators.maxLength(2000)]],
    categoryId: [''],
    priority: ['MEDIUM' as TaskPriority, [Validators.required]],
    status: ['PENDING' as TaskStatus, [Validators.required]],
    dueDate: [''],
  });

  constructor() {
    effect(() => {
      const task = this.editingTask();
      if (task) {
        this.form.setValue({
          title: task.title,
          description: task.description ?? '',
          categoryId: task.categoryId !== null ? String(task.categoryId) : '',
          priority: task.priority,
          status: task.status,
          dueDate: task.dueDate ? task.dueDate.slice(0, 16) : '',
        });
      } else {
        this.form.reset({
          title: '',
          description: '',
          categoryId: '',
          priority: 'MEDIUM',
          status: 'PENDING',
          dueDate: '',
        });
      }
    });
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    this.saved.emit({
      title: raw.title.trim(),
      description: raw.description.trim(),
      categoryId: raw.categoryId ? Number(raw.categoryId) : null,
      priority: raw.priority,
      status: raw.status,
      dueDate: raw.dueDate,
    });
  }
}
