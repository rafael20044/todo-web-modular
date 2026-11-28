export interface ISubtask {
  readonly id: number;
  readonly taskId: number;
  readonly title: string;
  readonly isCompleted: boolean;
  readonly position: number;
  readonly createdAt?: string;
  readonly updatedAt?: string;
}

export interface ICreateSubtask {
  readonly taskId: number;
  readonly title: string;
  readonly position?: number;
}
