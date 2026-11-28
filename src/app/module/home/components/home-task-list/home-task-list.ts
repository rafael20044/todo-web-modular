import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import {
  BadgeVariant,
  UiBadge,
  UiButton,
  UiCheckbox,
  UiEmptyState,
  UiPagination,
} from '../../../../shared/components';
import { ICategory } from '../../../../shared/model/category/ICategory';
import { ISubtask } from '../../../../shared/model/subtask/ISubtask';
import { ITask, TaskPriority, TaskStatus } from '../../../../shared/model/task/ITask';

@Component({
  imports: [UiBadge, UiButton, UiCheckbox, UiEmptyState, UiPagination],
  selector: 'app-home-task-list',
  templateUrl: './home-task-list.html',
  styleUrl: './home-task-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeTaskList {
  readonly tasks = input<readonly ITask[]>([]);
  readonly categories = input<readonly ICategory[]>([]);
  readonly pageNumber = input<number>(0);
  readonly totalPages = input<number>(1);
  readonly totalElements = input<number>(0);
  readonly first = input<boolean>(true);
  readonly last = input<boolean>(true);

  readonly createTaskClicked = output<void>();
  readonly editTaskClicked = output<ITask>();
  readonly deleteTaskClicked = output<number>();
  readonly toggleTaskCompleted = output<ITask>();
  readonly addSubtaskSubmitted = output<{ taskId: number; title: string }>();
  readonly toggleSubtaskCompleted = output<{ taskId: number; subtask: ISubtask }>();
  readonly deleteSubtaskClicked = output<{ taskId: number; subtaskId: number }>();
  readonly pageChanged = output<number>();

  protected readonly expandedTaskIds = signal<ReadonlySet<number>>(new Set([10]));
  protected readonly subtaskDrafts = signal<Readonly<Record<number, string>>>({});

  protected getCategoryById(categoryId: number | null): ICategory | undefined {
    if (categoryId === null) {
      return undefined;
    }
    return this.categories().find((cat) => cat.id === categoryId);
  }

  protected getPriorityVariant(priority: TaskPriority): BadgeVariant {
    switch (priority) {
      case 'URGENT':
        return 'rose';
      case 'HIGH':
        return 'amber';
      case 'MEDIUM':
        return 'indigo';
      default:
        return 'slate';
    }
  }

  protected getStatusVariant(status: TaskStatus): BadgeVariant {
    switch (status) {
      case 'COMPLETED':
        return 'emerald';
      case 'IN_PROGRESS':
        return 'amber';
      case 'CANCELLED':
        return 'rose';
      default:
        return 'slate';
    }
  }

  protected getCompletedSubtasksCount(subtasks?: readonly ISubtask[]): number {
    if (!subtasks || subtasks.length === 0) {
      return 0;
    }
    return subtasks.filter((item) => item.isCompleted).length;
  }

  protected isExpanded(taskId: number): boolean {
    return this.expandedTaskIds().has(taskId);
  }

  protected toggleExpand(taskId: number): void {
    this.expandedTaskIds.update((prev) => {
      const next = new Set(prev);
      if (next.has(taskId)) {
        next.delete(taskId);
      } else {
        next.add(taskId);
      }
      return next;
    });
  }

  protected getDraftTitle(taskId: number): string {
    return this.subtaskDrafts()[taskId] ?? '';
  }

  protected onDraftInput(taskId: number, event: Event): void {
    const target = event.target as HTMLInputElement;
    this.subtaskDrafts.update((prev) => ({
      ...prev,
      [taskId]: target.value,
    }));
  }

  protected onAddSubtask(taskId: number, event: Event): void {
    event.preventDefault();
    const title = this.getDraftTitle(taskId).trim();
    if (title.length < 2) {
      return;
    }
    this.addSubtaskSubmitted.emit({ taskId, title });
    this.subtaskDrafts.update((prev) => ({
      ...prev,
      [taskId]: '',
    }));
  }
}
