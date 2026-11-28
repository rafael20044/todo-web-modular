import { ISubtask } from '../subtask/ISubtask';

export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface ITask {
  readonly id: number;
  readonly userId: string;
  readonly categoryId: number | null;
  readonly title: string;
  readonly description: string | null;
  readonly status: TaskStatus;
  readonly priority: TaskPriority;
  readonly dueDate: string | null;
  readonly completedAt: string | null;
  readonly createdAt?: string;
  readonly updatedAt?: string;
  readonly subtasks?: readonly ISubtask[];
}

export interface ITaskFormValue {
  readonly title: string;
  readonly description: string;
  readonly categoryId: number | null;
  readonly priority: TaskPriority;
  readonly status: TaskStatus;
  readonly dueDate: string;
}
